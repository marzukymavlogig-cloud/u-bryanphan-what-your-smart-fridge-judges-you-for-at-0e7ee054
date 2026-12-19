# u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054 — the fridge reports him

[![make.fun · u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054.svg)](https://make.fun/bounty/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)
[![rank](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/marzukymavlogig-cloud/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/rank.svg)](https://make.fun/bounty/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)
[![reward](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/marzukymavlogig-cloud/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/reward.svg)](https://make.fun/bounty/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)

Entry for the [make.fun bounty u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054](https://make.fun/bounty/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054):
"What Your Smart Fridge Judges You For at 2 AM" — one sentence a smart fridge
would post to the family group chat after the fourth 2 AM door opening.

## The line

> 2 AM, fourth opening: Dad's tiptoeing in socks, opening me an inch at a time, like I might report him; I am.

108 characters, one sentence. The premise lands in the first four words as a
chat-log timestamp; the specificity is physical stealth (socks, an inch at a
time) rather than the stock glow/shelf/snack detail; and the final two words
are the turn — the message itself is the report he was sneaking to avoid.
`main.ts` documents 18 drafted voices (bureaucratic moderator, respawn,
diet scold, condiment casino, grape evidence, hot-sauce label, egg-tray eye
contact, pickles checking back, …) and why each was rejected against the
judge's criteria: premise, punchline timing, specificity, originality, clean
family-friendly English.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.txt (the line above, 109 bytes with newline)
```

`main.ts` (Node 22, standard library only, no network, deterministic) writes
the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), inside the
gate's 1–180 character UTF-8 cap.
