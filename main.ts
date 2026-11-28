// One Word for the Boss — entry generator.
// Writes the entry word to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The word is a single word, exactly as submitted, with no trailing newline.
//
// The entry gate: one word, 1–30 characters, and not only whitespace.
// "Buffering" is 9 characters — a boss whose decisions are always loading
// and never arrive.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Buffering";

// Guard the gate before writing anything, so a bad word fails loudly
// instead of producing a rejected entry file.
if (WORD.length < 1 || WORD.length > 30 || WORD.trim().length === 0) {
  throw new Error(`entry word must be 1-30 non-whitespace characters, got ${JSON.stringify(WORD)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
