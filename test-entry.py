#!/usr/bin/env python3
"""Local char-count test for deadline-excuse-potato v2 (written in-session).

Reads the FINAL LOCK from main.ts, runs it, and checks /output/entry.txt
against the kit contract: exactly 117 chars, one line, <= 120 chars,
byte-identical to the FINAL LOCK, no trailing newline.
"""
import hashlib
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
EXPECTED = (
    "I can't get the login code to submit this. I hid my phone to focus, "
    "forgot where, and baked it with a frozen lasagna."
)

failures = []


def check(name, ok, detail=""):
    print(f"{'PASS' if ok else 'FAIL'}  {name}" + (f" — {detail}" if detail else ""))
    if not ok:
        failures.append(name)


def main():
    # 1. The source of truth: main.ts must contain the FINAL LOCK verbatim.
    src = (ROOT / "main.ts").read_text(encoding="utf-8")
    m = re.search(r'const ENTRY_LINE =\n\s*"([^"]*)";', src)
    check("main.ts contains ENTRY_LINE", m is not None)
    if m:
        check("ENTRY_LINE in main.ts == FINAL LOCK", m.group(1) == EXPECTED)

    # 2. Independent char count of the FINAL LOCK itself.
    check("FINAL LOCK is 117 chars", len(EXPECTED) == 117, f"got {len(EXPECTED)}")
    check("FINAL LOCK is <= 120 chars", len(EXPECTED) <= 120)
    check("FINAL LOCK is one line", "\n" not in EXPECTED and "\r" not in EXPECTED)

    # 3. Run main.ts and check the produced entry file.
    subprocess.run(["node", "main.ts"], cwd=ROOT, check=True)
    buf = Path("/output/entry.txt").read_bytes()
    text = buf.decode("utf-8")
    check("file is valid UTF-8 (round-trips)", text.encode("utf-8") == buf)
    check("file is 117 chars", len(text) == 117, f"got {len(text)}")
    check("file is 117 bytes", len(buf) == 117, f"got {len(buf)}")
    check("file byte-identical to FINAL LOCK", text == EXPECTED)
    check(
        "sha256 matches expected",
        hashlib.sha256(buf).hexdigest()
        == hashlib.sha256(EXPECTED.encode("utf-8")).hexdigest(),
    )
    check("no trailing newline", not text.endswith("\n"))

    print("ALL CHECKS PASSED" if not failures else f"{len(failures)} CHECK(S) FAILED")
    return 0 if not failures else 1


if __name__ == "__main__":
    sys.exit(main())
