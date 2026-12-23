import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const assets = path.join(root, "assets");
const icons = path.join(assets, "icons");
const out = path.join(root, "src", "styles", "_assets.less");

function svgUri(file) {
  const raw = fs.readFileSync(path.join(icons, file), "utf8").trim();
  return `url("data:image/svg+xml,${encodeURIComponent(raw)}")`;
}

function dataUri(file, mime) {
  const b64 = fs.readFileSync(path.join(assets, file)).toString("base64");
  return `url("data:${mime};base64,${b64}")`;
}

const lines = [
  "/* Auto-generated from assets/ by scripts/build-assets.mjs — do not edit */",
  ":root {",
  `  --pk-backdrop: ${dataUri("bg-w.svg", "image/svg+xml")};`,
  `  --pk-banner-default: ${dataUri("banner.webp", "image/webp")};`,
  `  --pk-avatar-default: ${dataUri("avatar.png", "image/png")};`,
];

for (const file of fs.readdirSync(icons).sort()) {
  const name = file.replace(/\.svg$/, "").replace(/[^a-zA-Z0-9]/g, "_");
  lines.push(`  --pk-ico-${name}: ${svgUri(file)};`);
}
lines.push("}", "");

fs.writeFileSync(out, lines.join("\n"), "utf8");
console.log(`Wrote ${out} (${(fs.statSync(out).size / 1024).toFixed(1)} KB)`);
