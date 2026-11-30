// Local test harness for deadline-excuse-potato (written in-session).
// Runs main.ts, then checks /output/entry.txt against the contract:
// UTF-8, exactly 119 chars, one line, byte-identical to the FINAL LOCK,
// no trailing newline, no hidden characters.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const EXPECTED =
  "Sorry it's late. I was trying to leave a family lunch. Every time I picked up my coat, someone put a potato in my hand.";

const checks = [];
function check(name, ok, detail = "") {
  checks.push({ name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? " — " + detail : ""}`);
}

execFileSync(process.execPath, ["main.ts"], { stdio: "inherit" });

const buf = readFileSync("/output/entry.txt");
const text = buf.toString("utf8");

check("file is valid UTF-8 (round-trips)", Buffer.from(text, "utf8").equals(buf));
check("char count is 119", [...text].length === 119, `got ${[...text].length}`);
check("byte length is 119", buf.length === 119, `got ${buf.length}`);
check("single line (no CR/LF)", !text.includes("\n") && !text.includes("\r"));
check("not only whitespace", text.trim().length > 0);
check("byte-identical to FINAL LOCK", text === EXPECTED);
check(
  "sha256 matches expected",
  createHash("sha256").update(buf).digest("hex") ===
    createHash("sha256").update(EXPECTED, "utf8").digest("hex"),
);
check("no trailing newline", !text.endsWith("\n"));

const failed = checks.filter((c) => !c.ok).length;
console.log(failed === 0 ? "ALL CHECKS PASSED" : `${failed} CHECK(S) FAILED`);
process.exit(failed === 0 ? 0 : 1);
