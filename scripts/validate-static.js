import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const pages = ["index.html", "analysis.html", "settings.html"];
let failures = 0;
for (const page of pages) {
  const html = fs.readFileSync(path.join(root, page), "utf8");
  for (const match of html.matchAll(/(?:src|href)="(\.\/?[^"?#]+)(?:[?#][^"]*)?"/g)) {
    const relative = match[1].replace(/^\.\//, "");
    if (!relative || relative.startsWith("#")) continue;
    const target = path.join(root, relative);
    if (!fs.existsSync(target)) { console.error(`${page}: missing ${relative}`); failures += 1; }
  }
}
for (const file of ["guided-tour.js", "settings.js", "app.js", "analysis.js"]) {
  const source = fs.readFileSync(path.join(root, file), "utf8");
  if (!source.trim()) { console.error(`${file}: empty`); failures += 1; }
}
if (failures) process.exit(1);
console.log(`Static references valid across ${pages.length} pages; tour modules present.`);
