// deadline-excuse-potato — make.fun "The Funniest Deadline Excuse"
// Entrypoint: writes the single winning excuse line to /output/entry.txt.
// Contract (kit RULES.txt): /output/entry.txt must be UTF-8 text of
// 1–120 characters, not only whitespace, exactly one line.
// The line below is the v2 FINAL LOCK (117 chars, parent-verified):
// cross-check Gemini (rksukses27, Neon, reasoning Tinggi) verdict GANTI —
// the ChatGPT v2 customs line scored only 26/50 (7th of 8) in a blind duel,
// while this lasagna line won the duel (W, 44/50, round-robin 3–0).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "I can't get the login code to submit this. I hid my phone to focus, forgot where, and baked it with a frozen lasagna.";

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
  // byte-identical to the judged line (117 characters).
  writeFileSync(OUTPUT_FILE, ENTRY_LINE, "utf8");
  console.log(`wrote ${[...ENTRY_LINE].length} chars to ${OUTPUT_FILE}`);
}

main();
