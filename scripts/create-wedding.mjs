import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const direct = process.argv.find(value => value.startsWith("--name="))?.slice(7);
const flag = process.argv.indexOf("--name");
const name = direct ?? (flag >= 0 ? process.argv[flag + 1] : "");
if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) || name.length > 64) {
  console.error('Usage: npm run wedding:create -- --name="rahul-priya"');
  process.exit(1);
}

const destination = resolve(root, "customers", name);
await mkdir(resolve(root, "customers"), { recursive: true });
try {
  await mkdir(destination);
} catch (error) {
  if (error.code === "EEXIST") console.error(`A customer workspace already exists at ${destination}.`);
  else throw error;
  process.exit(1);
}

const files = [
  "src/app", "src/components", "src/types", "src/config/experience.ts", "src/config/themes.ts", "src/config/site.ts",
  "public/fonts", "public/icon.svg", "scripts", "package.json", "package-lock.json", "tsconfig.json",
  "next.config.ts", "postcss.config.mjs", "eslint.config.mjs", ".gitignore", ".vercelignore", ".env.example",
  "CUSTOMIZATION.md", "THEME_GUIDE.md", "MEDIA_OPTIMIZATION.md", "DEPLOYMENT.md", "CUSTOMER_SETUP.md",
];
for (const file of files) await cp(resolve(root, file), resolve(destination, file), { recursive: true });
const example = await readFile(resolve(root, "scripts/customer-example.ts"), "utf8");
await writeFile(resolve(destination, "src/config/wedding.ts"), example, { flag: "wx" });

const categories = ["couple","engagement","mehndi","haldi","sangeet","baraat","varmala","phere","vidaai","reception","family","memories","videos","music","posters","thumbnails"];
for (const category of categories) await mkdir(resolve(destination, "public/media", category), { recursive: true });

await writeFile(resolve(destination, "MEDIA_REQUIREMENTS.md"), `# ${name} media checklist

- [ ] \`public/media/couple/cover.webp\` — landscape couple cover, ideally 1600 × 1000 or larger.
- [ ] \`public/media/couple/bride.webp\` and \`groom.webp\` — portraits, ideally 800 × 1000.
- [ ] Supply a cover and chosen photographs for each enabled ceremony under its directory.
- [ ] Add cleared songs, videos, and matching posters to the configuration when available.
- [ ] Record ownership and applicable permissions before publishing.
`);
await writeFile(resolve(destination, "MEDIA_LICENSES.md"), "# Customer media permissions\n\nRecord the source, photographer or rights holder, license and guest consent where applicable.\n\nThe bundled display font license is under public/fonts/.\n");
await writeFile(resolve(destination, "README.md"), "# Wedding Memory Book\n\nEdit src/config/wedding.ts, supply the approved media, then run npm ci, npm run media:validate -- --strict, and npm run dev. See CUSTOMER_SETUP.md and DEPLOYMENT.md.\n");
console.log(`Created ${destination}\nEdit src/config/wedding.ts, add cleared media, run npm ci, then npm run media:validate -- --strict.`);
