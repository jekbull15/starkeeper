[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/jekbull15/starkeeper/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/jekbull15/starkeeper/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

# STARKEEPER — one prompt, one agent, one game

A make.fun entry for **"The agent builds a game from one prompt"**: a short video on X
shows an AI coding agent receiving a single prompt, writing a tiny browser game from it,
and the finished game running — ending on make.fun's referral end card.

## The one prompt

> Build a tiny browser game: I'm a lantern keeper catching falling stars in a basket —
> gold stars +10, blue stars +25, dodge the storm clouds, 3 lives, 60 seconds,
> faster and faster.

## The game

`game/index.html` is the whole game — one self-contained file, no build step, no network.
Open it in any browser and play with the mouse (or touch):

- **Gold stars** +10, **blue stars** +25; a combo of 5+ catches adds +5 each.
- **Storm clouds** cost a lantern (life). Three hits, or the 60-second clock, ends the run.
- Falling speed and spawn rate climb the whole minute.
- `game/index.html?pilot=1` lets a scripted keeper play on its own — that is how the
  gameplay in the video was filmed.

## The entry

`POST.json` names the X post that carries the video; `main.ts` (Node 22) copies it to the
output directory for make.fun's gate:

```
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
