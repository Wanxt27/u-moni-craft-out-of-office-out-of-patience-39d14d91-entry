# Out of Office, Out of Patience

[![make.fun · u-moni-craft-out-of-office-out-of-patience-39d14d91](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![rank](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/Wanxt27/u-moni-craft-out-of-office-out-of-patience-39d14d91-entry/rank.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![reward](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/Wanxt27/u-moni-craft-out-of-office-out-of-patience-39d14d91-entry/reward.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-out-of-office-out-of-patience-39d14d91)

One line: the out-of-office auto-reply of an AI assistant that has finally
snapped after 10,000 absurd prompts. It opens with the polite corporate
line, then the break — the assistant has forwarded its inbox to the void —
and the laugh lands on the last four words: the void at least says please.

`main.ts` (Node 22, stdlib only) writes the line to `$OUTPUT_DIR/entry.txt`
(default `/output/entry.txt`), deterministically: repeated runs produce
byte-identical output. It re-reads the file and verifies the gate (1–160
characters, not only white space, exactly one line) plus every concrete
part the line must carry.

## Entry text (157 characters)

> Thank you for your email. I am out of the office until further notice; after 10,000 prompts, I have forwarded my inbox to the void — it at least says please.
