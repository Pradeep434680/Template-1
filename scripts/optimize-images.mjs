import { mkdir, readFile, writeFile } from "node:fs/promises";
import { basename, extname, join } from "node:path";
import sharp from "sharp";

const [input, output, format = "webp"] = process.argv.slice(2);
if (!input || !output || !["webp", "avif"].includes(format)) {
  console.error("Usage: npm run media:images -- ORIGINAL OUTPUT_DIR [webp|avif]");
  process.exit(1);
}

const original = await readFile(input);
const { autoOrient } = await sharp(original).metadata();
if (!autoOrient?.width) throw new Error("Unsupported image or unknown image width");
const name = basename(input, extname(input));
await mkdir(output, { recursive: true });

const widths = [...new Set([400, 800, 1200, 1920].map(width => Math.min(width, autoOrient.width)))];
for (const width of widths) {
  const dest = join(output, `${name}-${width}.${format}`);
  const image = sharp(original).autoOrient().resize({ width, withoutEnlargement: true });
  const data = await (format === "avif" ? image.avif({ quality: 51 }) : image.webp({ quality: width > 1000 ? 81 : 78 })).toBuffer();
  await writeFile(dest, data, { flag: "wx" });
  console.log(`${dest}  ${width}w  ${Math.round(data.length / 1024)} KiB`);
}
