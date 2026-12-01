// Release Notes From Real Life — one brutally honest changelog line.
// The program writes exactly one line to /output/entry.txt (UTF-8, <=160 chars).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry: a changelog line for the habit of never starting on Monday.
const RELEASE_LINE =
  "v1.3: Removed the 'I'll start Monday' feature after 41 consecutive Mondays shipped nothing. Users report no change in behaviour.";

// The gate allows at most 160 characters; fail loudly instead of shipping a bad line.
const MAX_CHARS = 160;

// The single output file the gate reads; the entry carries no trailing newline.
const OUTPUT_FILE = "entry.txt";

function main(): void {
  const chars = [...RELEASE_LINE].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, outside the 1-${MAX_CHARS} gate`);
  }
  if (RELEASE_LINE.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  const outDir = process.argv[2] ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, OUTPUT_FILE);
  writeFileSync(outPath, RELEASE_LINE, "utf8");
}

main();
