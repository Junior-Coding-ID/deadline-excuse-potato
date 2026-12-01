# deadline-excuse-potato

[![Competition](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![Rank](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/Junior-Coding-ID/deadline-excuse-potato/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![Reward](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/Junior-Coding-ID/deadline-excuse-potato/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)

Entry for make.fun's **The Funniest Deadline Excuse** — one line, 117 characters, the funniest excuse a human gives for missing a deadline.

> I can't get the login code to submit this. I hid my phone to focus, forgot where, and baked it with a frozen lasagna.

`main.ts` (Node 22+) validates the line against the kit contract (UTF-8, 1–120 chars, one line, not only whitespace) and writes it byte-identical to `/output/entry.txt`, with no trailing newline.

## Why this line (v2)

A compressed three-beat escalation, each beat worse than the last:

1. **Hide the phone to focus** — a sensible, relatable productivity move.
2. **Forgot where** — the sensible move backfires; the focus tool is lost.
3. **Baked it with a frozen lasagna** — the phone turns up in the oven, cooked alongside dinner. The excuse is self-inflicted, concrete (frozen lasagna, not "dinner"), and spoken in a natural first-person voice — no setup, no punchline word, the absurd image does the work.

v1 (potato, 119 chars) placed Round 1 #46/2,619 (score 689.558). v2 replaces it after a Gemini cross-check blind duel: the ChatGPT v2 customs line scored only 26/50 (7th of 8 — recycled trope, postal-form diction), while this line won the duel (44/50, round-robin 3–0). Duplicate-checked: exact phrase and partial phrases return zero results.

Run `node test-entry.mjs` (or `python3 test-entry.py`) to verify the contract: 117 chars, one line, byte-identical to the FINAL LOCK.
