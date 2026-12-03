// Drama Queen Houseplant — re-entry #2 (fresh build, 3 Dec 2026).
// Fernando the fern files a one-star Yelp review against the owner
// who promised him sun and delivered a curtain shadow instead.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star: Fernando the fern was promised sun, got a curtain shadow instead, and two waterings since March \u2014 both cold tea, by accident.";
const MAX_CHARS = 140;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outName = "entry.txt";
// Full destination path, resolved once so the write below stays one step.
const outPath = join(outDir, outName);

function main(): void {
  const line = ENTRY.trim();
  // Gate: the scorer accepts 1-140 UTF-8 chars, a single line, nothing else.
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, line + "\n", "utf8");
}

main();
