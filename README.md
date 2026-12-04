# Word Alchemy — 炼词术

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Woewen/word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Woewen/word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Fuse two word-parts into a real English compound word. A small, complete,
original word game that runs in desktop Chrome from static files — no install,
no network, no build step. Open `game/index.html` and play.

## How to play

- Six word blocks appear. **Exactly two** of them fuse into a real compound
  word (BUTTER + FLY = BUTTERFLY).
- Click two blocks (or press **1–6**) to drop them into the furnace, then
  press **FUSE** (or **Enter**).
- A real word scores **+10**, plus **+2 per streak step** and **+1 per 5 seconds
  left** on the clock. A wrong pair just smokes: **−5**, and you try again.
- **10 rounds, 30 seconds each.** After round 10 you get your total score,
  correct count, longest streak and best word. Press **R** for the next round,
  or play again.

## The twist

Every round hides **one true fusion** among look-alikes — the parts are drawn
from real compounds, so the wrong pairs *almost* look right. Spotting the pair
that really belongs together is the game. 60 compound words are built in,
each with its Chinese meaning, shown when you fuse it.

## Controls

- Mouse: click blocks, FUSE, NEXT ROUND, START.
- Keyboard: **1–6** select a block, **Enter** fuse, **R** next round.

## Files

- `game/index.html` — page + styling for all three screens.
- `game/src/words.js` — the compound-word list (~60 words + Chinese meanings).
- `game/src/alchemy.js` — fuse logic, scoring, round building.
- `game/src/render.js` — DOM rendering of the screens.
- `game/src/input.js` — mouse and keyboard controls.
- `game/src/main.js` — game flow and `?shot=` screenshot staging.
- `main.ts` — hands the entry in: copies `game/` and `screenshots/` to
  `/output` and writes `dossier.json` via `vendor/makefun-game.ts`.

## Screenshots

`?shot=start` shows the start screen, `?shot=play` a mid-round scene,
`?shot=end` the results screen — each is a real render of the real game.
