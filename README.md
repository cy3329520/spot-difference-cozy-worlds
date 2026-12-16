# Spot the Difference: Cozy Worlds

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/cy3329520/spot-difference-cozy-worlds/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![make.fun reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/cy3329520/spot-difference-cozy-worlds/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

A complete, original spot-the-difference game that plays offline in a desktop
browser. Entry for the [make.fun](https://make.fun) bounty
"Make the best spot the difference game".

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with any static
server). Two near-identical illustrated pictures sit side by side; click a
difference on either picture to mark it. Find every difference before time
runs out.

- 6 hand-painted scenes: Sakura Town, Coral Reef, Forest Camp, Space
  Station, Desert Oasis and Snowy Village, each with 6-7 hidden differences
- Combo scoring for quick finds, a limited hint pulse, wrong-click time
  penalty, star ratings and a results screen
- Everything is procedural: scenes are painted with Canvas 2D vector shapes,
  ambient animation is clock-synced between both panels so it never creates
  false differences, and all music and sound effects are synthesized with
  WebAudio. No assets, no network requests.
- Progress (stars, best scores) is kept in localStorage

## Layout

- `game/index.html` — the whole game, one offline file
- `main.ts` — Node 22 entrypoint that copies `game/` and `screenshots/` to
  the output directory and writes `dossier.json` via `vendor/makefun-game.ts`
- `screenshots/` — real renders of the game
- `vendor/makefun-game.ts` — the make.fun kit library, unchanged

## Run the entrypoint

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
