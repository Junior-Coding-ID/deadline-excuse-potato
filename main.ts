// deadline-excuse-potato — make.fun "The Funniest Deadline Excuse"
// Entrypoint: writes the single winning excuse line to /output/entry.txt.
// Contract (kit RULES.txt): /output/entry.txt must be UTF-8 text of
// 1–120 characters, not only whitespace, exactly one line.
// The line below is the cross-duel winner (119 chars, parent-verified).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Sorry it's late. I was trying to leave a family lunch. Every time I picked up my coat, someone put a potato in my hand.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function validateEntry(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > 120) {
    throw new Error(`entry must be 1-120 characters, got ${chars.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validateEntry(ENTRY_LINE);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  // Write the line exactly, with no trailing newline, so the file is
  // byte-identical to the judged line (119 characters).
  writeFileSync(OUTPUT_FILE, ENTRY_LINE, "utf8");
  console.log(`wrote ${[...ENTRY_LINE].length} chars to ${OUTPUT_FILE}`);
}

main();
