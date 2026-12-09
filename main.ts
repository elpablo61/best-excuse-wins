import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest excuse for missing a deadline, in one sentence.
const entry =
  "I missed the deadline because Budi's karaoke ran until 4 a.m. and I couldn't hear my own thoughts, let alone type them.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const normalized = entry.trim();
if (normalized.length === 0) {
  throw new Error("entry is empty");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), normalized, "utf8");
console.log(`wrote entry.txt (${normalized.length} chars) to ${outDir}`);
