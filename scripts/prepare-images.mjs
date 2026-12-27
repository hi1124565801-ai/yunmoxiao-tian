import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const sourceRoot = "public/images";
const outputRoot = "public/image-previews";
const presets = {
  "projects/atlas": [384, 576, 640],
  profile: [96, 160, 256, 512, 768],
  photography: [64, 128, 256, 512, 800, 1100],
  writing: [128, 256, 384],
  media: [192, 384, 576],
  fieldwork: [384, 640, 960],
};
const manifest = {};

for (const [collection, widths] of Object.entries(presets)) {
  const dir = path.join(sourceRoot, collection);
  const entries = await readdir(dir, { recursive: true, withFileTypes: true });
  for (const entry of entries) {
    const supportedImage = /\.(jpe?g|webp)$/i.test(entry.name) || (collection === "profile" && /\.png$/i.test(entry.name));
    if (!entry.isFile() || !supportedImage) continue;
    const file = path.join(entry.parentPath, entry.name);
    const relative = path.relative(sourceRoot, file).split(path.sep).join("/");
    const { autoOrient } = await sharp(file).metadata();
    const displayWidths = collection === "projects/atlas" && entry.name.endsWith("-cover.webp")
      ? [48, 96, 150]
      : widths;
    const candidates = [...new Set(displayWidths.map(w => Math.min(w, autoOrient.width)))];
    const target = path.join(outputRoot, relative);
    await mkdir(path.dirname(target), { recursive: true });
    for (const width of candidates) {
      await sharp(file).autoOrient().resize({ width, withoutEnlargement: true })
        .webp({ quality: entry.name === "mechanism.webp" ? 90 : 81 })
        .toFile(`${target}.${width}.webp`);
    }
    manifest[`/images/${relative}`] = candidates;
  }
}

// Stable ordering keeps builds and source diffs reproducible.
const lines = Object.keys(manifest).sort().map(key =>
  `  ${JSON.stringify(key)}: [${manifest[key].join(", ")}]`
);
await writeFile("lib/image-preview-widths.json", "{\n" + lines.join(",\n") + "\n}\n");

// Keep the first frame self-contained. The responsive portrait replaces this small
// preview in place, and the browser never has to run the paper noise filter.
const portrait = await sharp("public/images/profile/yunmoxiao-main.jpg")
  .autoOrient().resize(112).webp({ quality: 48 }).toBuffer();
const paper = await sharp("public/images/paper-grain.svg")
  .flatten({ background: "#faf7ed" }).resize(72).png({ palette: true, colours: 8 }).toBuffer();
const poppies = await readFile("public/images/profile-poppies.svg", "utf8");

await writeFile("lib/home-art.css", [
  `.journal-paper { background-image: url("data:image/png;base64,${paper.toString("base64")}"); }`,
  `.portrait-frame:first-of-type { background-image: url("data:image/webp;base64,${portrait.toString("base64")}"); }`,
  `.pressed-poppies { background-image: url("data:image/svg+xml,${encodeURIComponent(poppies)}"); }`,
].join("\n") + "\n");
