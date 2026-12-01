// deadline-excuse-potato — make.fun "The Funniest Deadline Excuse"
// Entrypoint: writes the single winning excuse line to /output/entry.txt.
// Contract (kit RULES.txt): /output/entry.txt must be UTF-8 text of
// 1–120 characters, not only whitespace, exactly one line.
//
// The line below is the v2 FINAL LOCK (117 chars, parent-verified).
// It wins as a compressed three-beat escalation, each beat worse than
// the last:
//   1. Hide the phone to focus — a sensible productivity move.
//   2. Forgot where — the sensible move backfires; the focus tool is lost.
//   3. Baked it with a frozen lasagna — the phone turns up in the oven,
//      cooked alongside dinner. No setup, no punchline word: the absurd
//      image does the work.
// Cross-check Gemini (rksukses27, Neon, reasoning Tinggi) verdict GANTI —
// the ChatGPT v2 customs line scored only 26/50 (7th of 8) in a blind duel,
// while this lasagna line won the duel (W, 44/50, round-robin 3–0).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "I can't get the login code to submit this. I hid my phone to focus, forgot where, and baked it with a frozen lasagna.";

// Kit contract limits (RULES.txt): one line, 1–120 UTF-8 chars.
const MIN_CHARS = 1;
const MAX_CHARS = 120;

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function validateEntry(line: string): void {
  const chars = [...line];
  if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters per the kit contract, got ${chars.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace per the kit contract");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line (no CR or LF allowed)");
  }
}

function main(): void {
  validateEntry(ENTRY_LINE);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  // Write the line exactly, with no trailing newline, so the file is
  // byte-identical to the judged line (117 characters).
  // The kit grades the file byte-for-byte, so write exactly the line and
  // nothing else: no trailing newline, no BOM, no extra whitespace.
  writeFileSync(OUTPUT_FILE, ENTRY_LINE, "utf8");
  console.log(
    `wrote ${[...ENTRY_LINE].length} chars (${Buffer.byteLength(ENTRY_LINE, "utf8")} bytes) to ${OUTPUT_FILE}`,
  );
}

main();
