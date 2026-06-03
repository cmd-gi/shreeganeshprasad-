// Image compression script — converts large JPEGs to optimised WebP
// Run: node scripts/compress-images.mjs
import { execSync } from "child_process";
import { readdirSync, statSync, mkdirSync, existsSync } from "fs";
import { join, extname, basename } from "path";

const SRC_DIRS = [
  "src/assets",
  "src/assets/local",
];

const SIZE_THRESHOLD = 100 * 1024; // 100 KB — only compress files bigger than this
const QUALITY = 82;

for (const dir of SRC_DIRS) {
  const files = readdirSync(dir).filter(f => [".jpg", ".jpeg", ".png"].includes(extname(f).toLowerCase()));
  for (const file of files) {
    const fullPath = join(dir, file);
    const size = statSync(fullPath).size;
    const outName = basename(file, extname(file)) + ".webp";
    const outPath = join(dir, outName);

    if (size < SIZE_THRESHOLD) {
      console.log(`⏭  Skip  ${file} (${(size/1024).toFixed(0)} KB — already small)`);
      continue;
    }
    if (existsSync(outPath)) {
      console.log(`⏭  Skip  ${file} → already has ${outName}`);
      continue;
    }

    console.log(`🔄 Compressing ${file} (${(size/1024).toFixed(0)} KB) → ${outName}`);
    try {
      execSync(`npx -y sharp-cli --input "${fullPath}" --output "${outPath}" --quality ${QUALITY} --format webp`, { stdio: "inherit" });
      const newSize = statSync(outPath).size;
      console.log(`   ✅ ${outName} (${(newSize/1024).toFixed(0)} KB) — saved ${(((size-newSize)/size)*100).toFixed(0)}%`);
    } catch (e) {
      console.error(`   ❌ Failed: ${e.message}`);
    }
  }
}
console.log("\n✅ Done! Update your imports to use .webp versions.");
