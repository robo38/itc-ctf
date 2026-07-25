/**
 * One-shot asset pipeline: PNG -> WebP.
 *
 * Everything under public/ is copied verbatim into dist/ by Vite, so raw PNGs
 * ship at full weight. This converts them to WebP in place and parks the
 * originals in assets-src/ (outside publicDir) so they are preserved but never
 * deployed. Re-runnable: files already converted are skipped.
 *
 *   node scripts/optimize-images.mjs [--quality 82] [--dry]
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const PUBLIC_IMAGES = path.join(ROOT, "public/images");
const ARCHIVE = path.join(ROOT, "assets-src/images");

const args = process.argv.slice(2);
const dryRun = args.includes("--dry");
const quality = Number(args[args.indexOf("--quality") + 1]) || 82;

const walk = (dir, out = []) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
};

const pngs = walk(PUBLIC_IMAGES).filter((f) => f.toLowerCase().endsWith(".png"));
if (pngs.length === 0) {
  console.log("No PNGs left in public/images — already optimized.");
  process.exit(0);
}

const fmt = (bytes) => `${(bytes / 1048576).toFixed(2)} MB`;
let before = 0;
let after = 0;
const rows = [];

for (const src of pngs) {
  const rel = path.relative(PUBLIC_IMAGES, src);
  const dest = src.replace(/\.png$/i, ".webp");
  const srcBytes = fs.statSync(src).size;
  before += srcBytes;

  if (dryRun) {
    rows.push([rel, srcBytes, 0]);
    continue;
  }

  // Keep alpha; `effort: 6` trades encode time for a smaller file, which is the
  // right trade for build-time-only work.
  await sharp(src).webp({ quality, effort: 6 }).toFile(dest);

  const destBytes = fs.statSync(dest).size;
  after += destBytes;
  rows.push([rel, srcBytes, destBytes]);

  const archived = path.join(ARCHIVE, rel);
  fs.mkdirSync(path.dirname(archived), { recursive: true });
  fs.renameSync(src, archived);
}

rows.sort((a, b) => b[1] - a[1]);
for (const [rel, from, to] of rows.slice(0, 12)) {
  const pct = to ? `-${(100 - (to / from) * 100).toFixed(0)}%` : "";
  console.log(`  ${fmt(from).padStart(9)} -> ${fmt(to).padStart(9)}  ${pct.padStart(5)}  ${rel}`);
}
if (rows.length > 12) console.log(`  ... and ${rows.length - 12} more`);

console.log(`\n${rows.length} files, quality ${quality}`);
console.log(`total: ${fmt(before)} -> ${fmt(after)}  (-${(100 - (after / before) * 100).toFixed(1)}%)`);
if (!dryRun) console.log(`originals archived in assets-src/images/ (outside publicDir)`);
