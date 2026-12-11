import { readFileSync, realpathSync, statSync } from "node:fs";
import { dirname, extname, isAbsolute, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = fileURLToPath(new URL("../", import.meta.url));
const publicDir = resolve(root, "public");

// Evaluate trusted local TypeScript configuration with the same values used by Next.
const modules = new Map();
function loadConfig(path) {
  if (modules.has(path)) return modules.get(path);
  const exports = {};
  modules.set(path, exports);
  const { outputText } = ts.transpileModule(readFileSync(path, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const loadRelative = specifier => {
    const target = specifier.startsWith("@/") ? resolve(root, "src", specifier.slice(2)) : resolve(dirname(path), specifier);
    return loadConfig(target.endsWith(".ts") ? target : target + ".ts");
  };
  Function("exports", "require", outputText)(exports, loadRelative);
  return exports;
}

const { wedding } = loadConfig(resolve(root, "src/config/wedding.ts"));
const { defaultFeatures } = loadConfig(resolve(root, "src/config/experience.ts"));
const { productionWeddingUrl } = loadConfig(resolve(root, "src/config/site.ts"));
const features = { ...defaultFeatures, ...wedding.features };
const errors = [];
const warnings = [];
const entries = new Map();
const groups = {
  image: { extensions: [".webp", ".avif", ".jpg", ".jpeg", ".png"], bytes: 1.5 * 1024 * 1024 },
  audio: { extensions: [".mp3", ".m4a", ".aac", ".ogg", ".wav"], bytes: 8 * 1024 * 1024 },
  video: { extensions: [".mp4", ".webm"], bytes: 15 * 1024 * 1024 },
  icon: { extensions: [".svg", ".ico", ".png"], bytes: 128 * 1024 },
};

function add(src, kind, label, required = false) {
  const report = required ? errors : warnings;
  if (!src) {
    report.push(`${label} has no file path`);
    return;
  }
  const rootPrefix = kind === "icon" ? "/" : "/media/";
  if (typeof src !== "string" || !src.startsWith(rootPrefix) || src.startsWith("//") ||
      /[?#%\\]/.test(src) || src.split("/").includes("..")) {
    errors.push(`${label} has an invalid local path: ${src}`);
    return;
  }
  const prior = entries.get(src);
  if (prior) {
    prior.refs += 1;
    prior.required ||= required;
  } else {
    entries.set(src, { kind, label, required, refs: 1 });
  }
}
function photo(item, label, required = false) {
  add(item?.src, "image", label, required);
  if (!item) return;
  if (!item.alt?.trim()) warnings.push(`${label} has empty alternative text`);
  if (item.fullSrc) add(item.fullSrc, "image", `${label} full image`);
  if (item.thumbnail) add(item.thumbnail, "image", `${label} thumbnail`);
  item.variants?.forEach(variant => {
    if (!Number.isInteger(variant.width) || variant.width < 1) errors.push(`${label} has an invalid image variant width`);
    add(variant.src, "image", `${label} variant`);
  });
}
const photos = (items, label) => items?.forEach((item, index) => photo(item, `${label} ${index + 1}`));
const songs = items => items?.forEach(song => add(song.src, "audio", song.title));
function video(item) {
  if (!item) return;
  add(item.src, "video", item.title);
  if (item.webm) add(item.webm, "video", `${item.title} WebM`);
  photo(item.poster, `${item.title} poster`);
}

photo(wedding.hero?.desktop ?? wedding.cover, "Desktop hero", true);
if (features.opening) photo(wedding.cover, "Invitation cover", true);
if (wedding.hero?.mobile) photo(wedding.hero.mobile, "Mobile hero");
if (features.closing) photo(wedding.closingPhoto, "Closing photograph");
if (wedding.seo?.socialPhoto) photo(wedding.seo.socialPhoto, "Social photograph");
add(wedding.seo?.favicon ?? "/icon.svg", "icon", "Site icon");
const address = process.env.WEDDING_PUBLIC_URL || wedding.seo?.url;
if (address && !productionWeddingUrl(address)) errors.push("The public URL must be an absolute, permanent HTTPS address.");
photo(wedding.couple.bride.portrait, "Bride portrait");
photo(wedding.couple.groom.portrait, "Groom portrait");
photos(wedding.couple.photos, "Couple photograph");
photos(wedding.family.map(member => member.photo), "Family photograph");
const ceremonyIds = new Set();
for (const event of wedding.ceremonies.filter(event => event.enabled)) {
  if (!/^[a-z][a-z0-9-]*$/.test(event.id) || ceremonyIds.has(event.id) ||
      ["beginning","welcome","couple","story","chapters","family","notebook","memory-book","album","films","relive"].includes(event.id)) {
    errors.push(`Invalid or duplicate enabled chapter ID: ${event.id}`);
  }
  ceremonyIds.add(event.id);
  photo(event.cover, `${event.title} cover`);
  photos(event.photos, event.title);
  if (features.cinematicVideos || features.weddingReels) event.videos?.forEach(video);
  if (features.backgroundMusic) songs(event.music);
  if (features.promises) event.promises?.forEach(promise => { if (promise.photo) photo(promise.photo, promise.title); });
}
if (features.weddingTimeline) photos(wedding.timeline.map(entry => entry.photo), "Timeline");
if (features.photoGallery) photos(wedding.featuredPhotos, "Featured");
if (features.cinematicVideos || features.weddingReels) wedding.featuredVideos?.forEach(video);
if (features.backgroundMusic) songs(wedding.songs);
if (features.digitalFlipbook) wedding.bookPages?.forEach(page => photos(page.photos, page.title));
if (features.memoryNotebook) wedding.diary?.forEach(entry => {
  if (entry.photo) photo(entry.photo, entry.title);
  photos(entry.photos, entry.title);
  if (features.cinematicVideos) video(entry.video);
});
if (features.cinematicSlideshow) {
  wedding.slideshow?.slides?.forEach(slide => photo(slide.photo, slide.title));
  if (features.backgroundMusic && wedding.slideshow?.song) songs([wedding.slideshow.song]);
}
wedding.memories?.forEach(item => { if (item.photo) photo(item.photo, item.title); });

let bytes = 0;
for (const [src, entry] of entries) {
  const group = groups[entry.kind];
  if (!group.extensions.includes(extname(src).toLowerCase())) {
    errors.push(`Unsupported ${entry.kind} extension: ${src}`);
    continue;
  }
  try {
    const diskPath = realpathSync(resolve(publicDir, "." + src));
    const fromPublic = relative(realpathSync(publicDir), diskPath);
    if (isAbsolute(fromPublic) || fromPublic === ".." || fromPublic.startsWith("../")) throw new Error("Path escapes public");
    const info = statSync(diskPath);
    if (!info.isFile() || !info.size) throw new Error("Empty or non-file asset");
    if (info.size > group.bytes) warnings.push(`Large ${entry.kind}: ${src} (${Math.round(info.size / 1024)} KiB)`);
    bytes += info.size;
  } catch {
    (entry.required ? errors : warnings).push(`${entry.label}: missing or unusable file ${src}`);
  }
}

const shared = [...entries].filter(([, entry]) => entry.refs > 1);
console.log(`Media: ${entries.size} unique paths, ${(bytes / 1048576).toFixed(2)} MiB, ${shared.length} shared references.`);
if (shared.length) console.log("Most reused:", shared.sort((a, b) => b[1].refs - a[1].refs).slice(0, 5).map(([src, entry]) => `${src} ×${entry.refs}`).join(", "));
for (const warning of new Set(warnings)) console.warn(`WARNING ${warning}`);
for (const error of new Set(errors)) console.error(`ERROR ${error}`);
console.log(`${new Set(errors).size} errors; ${new Set(warnings).size} warnings.`);
if (errors.length || (warnings.length && process.argv.includes("--strict"))) process.exitCode = 1;
