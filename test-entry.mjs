// Local test harness for deadline-excuse-potato v2 (written in-session).
// Runs main.ts, then checks /output/entry.txt against the contract:
// UTF-8, exactly 117 chars, one line, byte-identical to the FINAL LOCK,
// no trailing newline, no hidden characters.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const EXPECTED =
  "I can't get the login code to submit this. I hid my phone to focus, forgot where, and baked it with a frozen lasagna.";

const checks = [];
function check(name, ok, detail = "") {
  checks.push({ name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? " — " + detail : ""}`);
}

execFileSync(process.execPath, ["main.ts"], { stdio: "inherit" });

const buf = readFileSync("/output/entry.txt");
const text = buf.toString("utf8");

check("file is valid UTF-8 (round-trips)", Buffer.from(text, "utf8").equals(buf));
check("char count is 117", [...text].length === 117, `got ${[...text].length}`);
check("byte length is 117", buf.length === 117, `got ${buf.length}`);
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
