# The World Today — Sunday 6 December 2026

[![make.fun bounty](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/hadiba924-prog/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/hadiba924-prog/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206)

One image that sums up the world's news of **Sunday 6 December 2026**:
a dense newspaper front page — "The World Today" — leading with the
U.S. firing-squad execution of the Fort Hood gunman (the first U.S.
military execution in 65 years) and Reuters' report of China's
satellite-fired missile-interception test, then 30 more dated stories
across the Middle East, Europe, Asia, Africa, markets and tech, and
sport and weather — from Ukraine's strike on a Russian chemical plant
and the Gambia awaiting election results to Bitcoin falling below
$42,000 and Chelsea beating Liverpool 3–0. Every headline names an
event that happened, or was first reported, on 6 December 2026.

## How it works

`main.ts` (Node 22, standard library only) copies `entry.png` into
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`), first checking
that the file is a whole PNG or JPEG under the 1 MiB limit, then
verifying the written bytes match the source byte for byte
(size + SHA-256). The program is deterministic: two runs write
identical bytes.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Entry

- Competition: [news-image-20261206](https://make.fun/bounty/news-image-20261206)
  — "Sum up 6 December's world news in one image" ($100)
- Image: `entry.png` — 1024×1024 JPEG, 287,023 bytes
- License: MIT (see `LICENSE`)
