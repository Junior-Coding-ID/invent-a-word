import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir =
  process.env.OUTPUT_DIR ||
  process.env.MAKEFUN_OUTPUT_DIR ||
  "/output";

const entry =
  "twidaze: The brief disorientation of waking unsure whether the light outside is dawn or dusk.";

// Gate check (mirror of the bounty gate): 1-140 chars, not only whitespace,
// single line, no trailing newline.
if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${entry.length}`);
}
if (entry.trim().length === 0 || entry.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
