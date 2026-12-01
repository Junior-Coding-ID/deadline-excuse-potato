# deadline-excuse-potato — v3

[![Competition](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![Rank](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/Junior-Coding-ID/deadline-excuse-potato/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![Reward](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/Junior-Coding-ID/deadline-excuse-potato/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)

Entry for make.fun's **The Funniest Deadline Excuse** — one sentence, 91 characters, the funniest excuse for missing a deadline.

> Sorry I'm late; six of us searched under a porch for a marble that was in the kid's pocket.

## Why this line (v3)

A whole search party mobilized for one tiny object that was in the kid's pocket all along. Six people, under a porch, hunting a marble — the scale of the effort is wildly out of proportion to the thing lost, and the reveal lands in the last four words: the marble was never lost at all, just pocketed. No setup wasted, no punchline word, the image does the work: everyone can picture six adults crawling under a porch while the kid stands there with the answer in his pocket.

## History

- v1 (potato, 119 chars) — Round 1 #46 / 2,619, score 689.558.
- v2 (lasagna, 114 chars) — Round 2 #611 / 3,223, score 503.743 (regression).
- v3 (marble, 91 chars) — FINAL LOCK, decided by two independent AIs (ChatGPT v3 + Gemini cross-check: verdict KEEP). Marble beat potato in both duel directions (+3 clean, never flipped); the strongest rival, kite, won only by a flipped margin and risks being punished by the judge for implausibility. Honest note: beating v1's real score of 689.558 is unproven — both AIs' verdicts are simulation, not a final-round guarantee.

## Verify

```sh
node main.ts
node test-entry.mjs
python3 test_entry.py
```

Asserts the judged text is exactly 91 characters, a single line, one sentence, and byte-identical to the FINAL LOCK (sha256 `9d3a62f16bebd2c2ddff5ca724b40b17b29912ba4572a75296e65d02efd7dc7e`). Storage may carry one trailing LF: the GitHub web editor appends one on save, so the GitHub copy of `answer.txt` is 92 bytes while the local file is 91 bytes — the judged 91-character line is identical in both, and the test accepts both variants (but rejects two trailing newlines or any other difference).
