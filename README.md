# word-forge

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/revvtenebrae/word-forge/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/revvtenebrae/word-forge/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Word Forge** — fuse two roots, forge a real word. A small, complete, original word game that runs in desktop Chrome from static files, with no install and no network connection.

## The wordplay

You are not guessing a hidden word — you are **building** words. Your rack holds root words (SUN, FIRE, SNOW…). Pick two and forge them: if they make a real compound word (SUN + LIGHT = SUNLIGHT), you score and the forged word returns to the rack as a new root, so it can be forged again — SUNFLOWER + SEED = SUNFLOWERSEED, a word forged twice. Complete a whole word family (all the SUN words, all the FIRE words…) for a +150 set bonus. Three rounds, 120 seconds each; three forges in a row without a miss doubles your points.

## Rules

- Pick two roots from the rack (click, or press 1–9), then press FORGE (or Enter).
- A real compound word scores 10 points per letter; a miss breaks your streak.
- Every forged word joins the rack as a new root and can be forged again.
- Completing a whole family pays +150.
- Hints (H) reveal one valid pair for −25 points, 3 per round.
- The round ends when the 120-second clock runs out; the game ends after round 3.

## Controls

- Mouse: click two roots, click FORGE IT.
- Keyboard: 1–9 pick a root, Enter forge, H hint, M sound on/off, Space start.

## Run it

```sh
python3 -m http.server 8080 --directory game
# then open http://localhost:8080 in desktop Chrome
```

Or serve `game/` with any static HTTP server and open `index.html`. No build step, no network requests, no files outside `game/`.

## Files

- `game/index.html` — the page; `game/styles.css` — the smithy look.
- `game/src/words.js` — the wordbook: 128 compounds with meanings and families.
- `game/src/forge.js` — the game: racks, forging, chains, sets, scoring, clock.
- `game/src/render.js` — the painter: state into DOM.
- `game/src/sound.js` — synthesized clinks and chimes (WebAudio, no files).
- `game/src/shots.js` — the three screenshot scenes.
- `game/src/main.js` — boot, input and the one loop.
- `main.ts` — the hand-in program: copies `game/` + `screenshots/` and writes `dossier.json`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=yfz6tkgr&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
