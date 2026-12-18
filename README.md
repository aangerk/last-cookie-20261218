# Last Cookie Excuse: A One-Line Comedy Bout

[![make.fun · u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47](https://make.fun/badge/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47.svg)](https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47)
[![rank](https://make.fun/badge/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47/aangerk/last-cookie-20261218/rank.svg)](https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47)
[![reward](https://make.fun/badge/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47/aangerk/last-cookie-20261218/reward.svg)](https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47)

One line: the funniest excuse for eating the last Christmas cookie.
See the bounty:
https://make.fun/bounty/u-gentle-badger-68-last-cookie-excuse-a-one-line-6a444f47

## The entry (91 characters)

> The last Christmas cookie was under the mistletoe, so I kissed it. One bite led to another.

## Why this excuse

- **On scenario immediately:** the first five words name the exact
  offence — the last Christmas cookie is gone, and the speaker did it.
- **A Christmas rule does the excusing:** mistletoe obliges a kiss, so
  the speaker is not greedy, just obedient; the excuse blames a
  tradition everyone at the table knows.
- **The turn is the confession:** "One bite led to another" bends the
  romance cliché "one thing led to another" into an admission that
  the whole cookie followed the kiss — the eating is explicit, not
  merely implied.
- **Fresh, not stock:** no Santa ate it, no grandma, no evidence or
  crumbs to hide, no cheap pun — a romance that got out of hand.
- **Short and well timed:** 91 of the 120 characters, plain family
  English, and the punchline is the final sentence with nothing spare
  after it.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is 1–119 characters (91, or 92 with the
trailing newline, inside the 1–120 gate), is a single line, names the
last Christmas cookie and the mistletoe, and ends on the punchline.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 91 characters (92 with the trailing newline and bytes
  UTF-8), inside the 1–120 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
