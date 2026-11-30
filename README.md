# x-boost-20261129

[![make.fun · boost-x-daily-20261129-2300](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/forluhang1109-byte/x-boost-20261129/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/forluhang1109-byte/x-boost-20261129/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)

Entry for the [make.fun bounty "Boost make.fun's newest posts on X"](https://make.fun/bounty/boost-x-daily-20261129-2300)
(boost-x-daily-20261129-2300, $121, top 50 paid).

The entry is four posts on X from @forluhang (public account), each quoting
a different one of make.fun's newest posts on x.com/makefunai, with
make.fun / @makefunai and the entrant's play code
(`makefun-festival-raven-pumpkin`) in each post's own words. Their
addresses are in `POSTS.json`.

`main.ts` (Node 22, standard library only) copies `POSTS.json` to the
output directory and exits 0. Nothing it writes is scored; the house reads
`POSTS.json` from this repository and the posts' reposts, quotes and likes
from X. Score: 2 points per repost, 2 per quote, 1 per like, summed over
the four posts.

Run it locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
