import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const assets = path.join(root, "assets");
const icons = path.join(assets, "icons");
const out = path.join(root, "src", "styles", "_assets.less");
const fontsOut = path.join(root, "src", "styles", "_fonts.less");

function svgUri(file, dir = icons) {
  const raw = fs.readFileSync(path.join(dir, file), "utf8").trim();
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
  `  --pk-avatar-default: ${svgUri("noavatar.svg", assets)};`,
];

for (const file of fs.readdirSync(icons).sort()) {
  const name = file.replace(/\.svg$/, "").replace(/[^a-zA-Z0-9]/g, "_");
  lines.push(`  --pk-ico-${name}: ${svgUri(file)};`);
}
lines.push("}", "");
fs.writeFileSync(out, lines.join("\n"), "utf8");

const faces = [
  ["HarmonyOS Sans", "300", "HarmonyOS_Sans_regular.sub.woff2"],
  ["HarmonyOS Sans", "normal", "HarmonyOS_Sans_regular.sub.woff2"],
  ["HarmonyOS Sans", "500", "HarmonyOS_Sans_medium.sub.woff2"],
  ["Rounded Mplus 1c", "normal", "RoundedMplus1c_regular.woff2"],
  ["Rounded Mplus 1c", "bold", "RoundedMplus1c_bold.woff2"],
  ["Source Code Pro", "normal", "SourceCodePro_regular.woff2"],
];
const fontLines = [
  "/* Auto-generated from assets/ by scripts/build-assets.mjs — do not edit */",
  "@font-face { font-family: 'Color Emoji'; src: local('Apple Color Emoji'), local('Segoe UI Emoji'), local('Segoe UI Symbol'), local('Noto Color Emoji'); }",
];
for (const [family, weight, file] of faces) {
  fontLines.push(
    `@font-face { font-family: '${family}'; src: ${dataUri(file, "font/woff2")} format('woff2'); font-weight: ${weight}; font-display: swap; }`,
  );
}
fs.writeFileSync(fontsOut, fontLines.join("\n") + "\n", "utf8");
console.log(`Wrote ${out} (${(fs.statSync(out).size / 1024).toFixed(1)} KB)`);
console.log(`Wrote ${fontsOut} (${(fs.statSync(fontsOut).size / 1024).toFixed(1)} KB)`);
