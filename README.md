# Boost make.fun's newest posts on X

[![make.fun · boost-x-daily-20261129-0000](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![rank](https://make.fun/badge/boost-x-daily-20261129-0000/27rangga/boost-x-daily-20261129/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![reward](https://make.fun/badge/boost-x-daily-20261129-0000/27rangga/boost-x-daily-20261129/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)

Entry for [make.fun's “Boost make.fun's newest posts on X” bounty](https://make.fun/bounty/boost-x-daily-20261129-0000) ($100, top 50 paid): a Node program that hands in up to 4 of your own X posts, each a quote of a different one of @makefunai's newest posts.
Deadline: **29 Nov 2026, 13:00 WIB** (06:00 UTC). Results within 7 days of deadline.

## Why this one is worth it

- Only **1 submission** so far (07:23 WIB scan; entry "Four replies to make.fun's
  newest posts", passed). Top 50 share $100: 1st $20, 2nd $11, 3rd $7, 4th $5,
  5th $3, 6th–14th $2, 15th–50th $1.
- Score = 2 pts per repost, 2 per quote, 1 per like, summed over up to 4 posts.
  Replies to your posts score 0; views only break exact ties.
- The house re-reads every post at the deadline through FxTwitter; that reading
  decides the places. Posts must stay public until results are out.

## What this kit is

- `POSTS.json` — a JSON **object of the list form `{"posts": [...]}`**
  listing 1–4 of the entrant's own X posts (@ucok29953), each a quote of (or
  reply to) a different one of make.fun's newest posts on x.com/makefunai.
  Any other shape (numbered keys, a single `{"url": ...}`) is refused by the
  gate, so the list form is mandatory even for one post.
- `main.ts` — Node 22+ program, standard library only, no network. Per the
  harness contract it **copies POSTS.json byte-for-byte to /output/POSTS.json**
  (the two harness runs must write identical bytes). It validates the shape
  first (object of the list form `{"posts": [...]}`, 1–4 entries, x.com /
  twitter.com status addresses or bare ids). In the grader's container the
  repo is at /bot (read-only) and the output is /output; outside it, run
  with `MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out`.
- `LICENSE` — MIT (OSI-approved, as the brief requires).

## How to run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node --experimental-strip-types main.ts   # writes out/POSTS.json
```

## Still to do before submit (delivery checklist)

1. **RANGGA posts 4 quotes on X** from @ucok29953 (public, stays public until
   results). Each quotes/replies a DIFFERENT newest @makefunai post from the
   pool (posts from the floor post the bounty page names on; plain reposts of
   @makefunai and replies to other accounts don't count). Each post's own words
   must carry make.fun (link or written out) and/or @makefunai, PLUS the fresh
   play code for THIS bounty. One post per make.fun post; no bought/botted/
   coordinated engagement (disqualifies).
2. **Play code: fetch fresh** via authenticated `GET
   /api/competitions/boost-x-daily-20261129-0000/play-code` with the stored
   make.fun API key. Do NOT reuse the old meme-x code
   `makefun-ocelot-easel-rutabaga` (that was for gta6-meme-x-01 only).
3. Fill `POSTS.json` with the 4 real post URLs, run main.ts, and **validate
   with the kit CLI check before submitting** — the CLI is the authority on the
   exact POSTS.json key shape. If the CLI wants a different shape, change the
   template to match; main.ts accepts any object keys as long as there are 1–4
   valid status addresses.
4. **Repo**: public GitHub repo under RANGGA's account (27rangga), created after
   the competition opened, with main.ts + POSTS.json + LICENSE at root.
5. **Transcripts**: entry is refused without the AI session transcripts that
   wrote the repo — include them with the submission (the kit's `bundle`).
6. **Payout**: USDC on Solana from the escrow — winners claim to a Solana wallet
   linked to the make.fun account. Check that @27rangga has a Solana wallet
   linked before counting on the payout.

## Status

Kit prepared + verified 29 Nov 2026 ~07:55 WIB (main.ts run twice, output
byte-identical; template POSTS.json restored afterwards). `POSTS.json` filled
29 Nov 2026 ~08:30 WIB with the 3 real quote posts (all from @ucok29953,
each quoting a different @makefunai post, each carrying the fresh play code
for this bounty); main.ts run twice again, output byte-identical
(sha256 219bb3ad6f481502f84a8fb816890b20df5ec40b32be5f47fb8b04fd50110e20).
**CORRECTION 29 Nov ~08:45 WIB (from the official kit, downloaded from
make.fun): the gate REQUIRES the list form `{"posts": [...]}` — the
numbered-keys object first used is refused. `POSTS.json` was rewritten to
the list form and `main.ts` rewritten to copy from the repo (/bot) to
/output (the first version wrote to a relative ./output, which is the
read-only /bot in the grader's container and would have failed). Also,
post 2 (quote of @makefunai 2122068153132064872, 16 Nov) was REMOVED: the
pool starts at floor post 2126464138864152907, so that quoted post is below
the pool and including it would refuse the WHOLE entry. Final list: the 2
quotes of recent Snag posts (2126802318142456025, 2126802662632968376). A
4th quote URL from Rangga is being verified; if valid (quote of a different
pool post at/above the floor, carrying the play code) it joins the list.
The 4 newest @makefunai posts could NOT be read from this VM (x.com returns
403 to the guest browser; xcancel 451; web search found no recent @makefunai
posts), so RANGGA picked the pool posts on his own phone while signed in,
and the quotes were verified one by one in the signed-in device browser.
Draft quote texts are in the handoff message, not in this kit.
