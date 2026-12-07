[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/aml0301/point-and-click-game-20261207/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/aml0301/point-and-click-game-20261207/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

# The Last Lantern

A complete, original point and click game for the [make.fun best-point-and-click-game bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000). It runs offline in a desktop browser from
static files: no build step, no network request, no library.

## The story

Nia, a young lantern-mender, keeps a rooftop workshop above a foggy harbor
town. Tonight is the Lantern Festival — but the great harbor lantern has
gone dark, and no boats can find their way home. Her friend Pip, a moth who
remembers everything, helps her mend it: a brass key in the workbench
drawer, a paper lantern locked in the cabinet, and a hook by the window
where the light belongs.

## How to play

- **Click** the glowing hotspots: the workbench drawer, the locked cabinet,
  the window hook. The cursor names each one as you hover it.
- **Tab** walks the hotspots, **Enter** uses the one in focus.
- **M** mutes the synthesized sounds, **R** starts again after the ending.
- Pip remembers what you did: his dialogue changes after every step, and
  the wrong order gets a different answer than the right one.

## Files

- `game/index.html` — the page; everything is drawn on one canvas.
- `game/src/config.js` — layout, hotspots, Pip's lines, palette.
- `game/src/state.js` — flags, inventory, hotspot rules.
- `game/src/art.js` — the painted scene: harbor, workshop, Nia, Pip.
- `game/src/dialogue.js` — what the dialogue bar shows, and the hint.
- `game/src/audio.js` — WebAudio chimes and knocks, no sound files.
- `game/src/input.js` — mouse and keyboard.
- `game/src/main.js` — bootstrap, game loop, staged `?shot=` scenes.
- `main.ts` — the hand-in program: copies `game/` and `screenshots/` to
  `/output` and writes `dossier.json` with the vendored make.fun library.
- `screenshots/` — 4 real renders of the game's own code, taken in a
  headless browser; the first by name is the cover.

## Play it locally

```
node serve.ts          # game/ on http://localhost:8080
```

## Hand it in (local check)

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
