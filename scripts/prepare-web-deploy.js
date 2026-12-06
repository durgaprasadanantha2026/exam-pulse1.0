const fs = require("fs");
const path = require("path");

const root = path.join(process.cwd(), "dist");
if (!fs.existsSync(root)) {
  console.error("dist/ not found; run `expo export --platform web` first.");
  process.exit(1);
}

// 1. Remove source maps (Sites rejects them).
let removed = 0;
function walk(dir, fn) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, fn);
    else fn(full);
  }
}
walk(root, (file) => {
  if (file.endsWith(".map")) {
    fs.unlinkSync(file);
    removed++;
  }
});

// 2. Rename the disallowed node_modules asset folder.
const nm = path.join(root, "assets", "node_modules");
const vendor = path.join(root, "assets", "vendor");
if (fs.existsSync(nm)) {
  if (fs.existsSync(vendor)) fs.rmSync(vendor, { recursive: true, force: true });
  fs.renameSync(nm, vendor);
}

// 3. Rewrite references in text assets.
const textExt = new Set([".js", ".html", ".css", ".json", ".txt"]);
walk(root, (file) => {
  const ext = path.extname(file).toLowerCase();
  if (!textExt.has(ext)) return;
  let src = fs.readFileSync(file, "utf8");
  if (src.includes("assets/node_modules/")) {
    src = src.split("assets/node_modules/").join("assets/vendor/");
    fs.writeFileSync(file, src, "utf8");
  }
});

console.log(`Prepared dist/: removed ${removed} source map(s).`);
