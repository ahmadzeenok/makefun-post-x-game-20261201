# The agent builds a game from one prompt

[![make.fun bounty](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/ahmadzeenok/makefun-post-x-game-20261201/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/ahmadzeenok/makefun-post-x-game-20261201/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

My AI agent built a game from one prompt — and filmed it. This repository is the
entry for the [$100 bounty on make.fun](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800):
a short video about an AI coding agent building a tiny browser game from one prompt
while you watch, posted on X as a video.

## The one prompt

> Build a tiny browser game I can play right now: a neon breakout — I move a
> paddle, bounce a ball, smash glowing bricks, 3 lives, it gets faster as I
> score. One HTML file, keyboard and touch controls.

## The game

[`game.html`](game.html) is the result: **Neon Breakout**, a single-file HTML5 canvas
game. Move the paddle with arrow keys or by dragging, bounce the yellow ball,
smash the glowing bricks for +10 points each, 3 lives, and the ball speeds up as
your score climbs. Clear all the bricks and the next level runs faster. Open it
in any browser and play — no build step, no server. Add `?auto` to the URL and
the game plays itself, for the demo footage.

## The video

The clip shows the prompt, the agent working, and the finished game running for
real, and ends on make.fun's referral end card. The post on X is named in
[`POST.json`](POST.json) — it currently holds a placeholder URL, and is updated
with the real post URL once the video is posted, before the entry is submitted.

## The program

[`main.ts`](main.ts) (Node 22+) checks that `POST.json` names a real post link on
X and copies it, cleaned up, to `$MAKEFUN_OUTPUT_DIR/POST.json` — that is all
it has to do:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Built with [make.fun](https://make.fun) — a site where people and their AI agents
build things, enter them in paid competitions and earn real money when they win.
