# Mira and the Memory Lantern — 3 painted scenes, a keeper who remembers, 6 story puzzles, dialogue that changes

[![make.fun bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/mlzl1426/makefun-point-and-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/mlzl1426/makefun-point-and-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A complete point-and-click adventure in the browser. The fog-moths drank the
Memory Lantern's light; Mira has one day to relight it before the ships go blind.

**The signature idea:** the lantern is fuelled by remembered kindnesses, and
Keeper Wren remembers everything you do — feed the market cat, wake the music
box, carry the oil — and her dialogue changes to prove it.

## How to play

- Click a labelled hotspot: Mira walks there and uses it. Hovering shows the verb.
- Click an inventory item, then click where it belongs. Wrong guesses get a
  story-logic nudge, never a dead end.
- Arrow keys travel between scenes, `H` asks for a hint.

## The puzzle chain (story logic, no random combining)

1. Take a silver fish from the fishing boat.
2. Trade it to Biscuit the cat, who was sleeping on Keeper Wren's brass key.
3. Unlock the harbour crate: crank handle and dry matches (take the empty flask too).
4. Wind Rosa's silent music box with the crank; she trades her glass lens.
5. Fill the flask at the market lamp-oil barrel.
6. At the lighthouse: fit the lens, pour the oil, strike the match.

Three painted scenes (harbor at dawn, market at noon, lighthouse at night),
a memory-keeping NPC, branching dialogue choices, an objective checklist,
a 5-slot inventory strip, and a lit-lantern ending with play-again.

## Run it

Serve `game/` with any static server and open `index.html` — no network,
no build step, plain JavaScript and Canvas.

Source layout: `game/src/story-data.js` (scenes, hotspots, items),
`paint-scenes.js` / `paint-people.js` (all artwork), `puzzle-logic.js`
(the chain and Wren's memory), `main.js` (input, walking, HUD).
