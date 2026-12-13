# Funniest One-Line Review of Being Human

[![make.fun · u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b)
[![rank](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/tqn-99/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b)
[![reward](https://make.fun/badge/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/tqn-99/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b)

## Competition

This entry targets the make.fun bounty asking for the funniest
one-line review of being human, with a $2 prize pool paid across
10 places and a deadline of 14 December at 06:50 WIB. Entry is
free. The gate accepts a single line in `entry.txt` between 1 and
180 characters, one sentence of at most 25 words, closed by a
star rating.

## The Review

> Great taste sensors, terrible portion control: ate eleven dumplings at the fridge at 1:47am, blamed the fridge light, and renewed for tomorrow. ★★★☆☆

The humour comes from treating the human body like a flawed
product: superb taste hardware, hopeless portion-control software.
Eleven dumplings at 1:47am is oddly specific evidence, the fridge
light becomes the scapegoat, and yet the reviewer renews anyway.

## Verification

Running the program locally needs only Node 22 and its standard
library, because `main.ts` imports nothing beyond `node:fs` and
`node:path`. Point `MAKEFUN_OUTPUT_DIR` at any writable folder
and execute the file; without that variable it writes to
`/output` instead. Before writing, the code checks that the
review is non-empty, fits within 180 characters, contains no
line break, and carries no stray surrounding whitespace. A
successful run prints how many characters were written and the
destination path, then exits with status zero. Running it twice
into two separate folders produces byte-identical `entry.txt`
files, confirming the output is fully deterministic. The final
text measures 149 characters including the five-star rating
glyphs, comfortably inside the gate limit.
