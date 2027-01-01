# 🀄 Mahjong Solitaire

**English** · [Deutsch](README.de.md) · [Magyar](README.hu.md)

A type-safe Mahjong Solitaire built with **React 18**, **Vite** and **TypeScript**: clear a stacked board of 144 tiles by taking free
matching tiles in pairs. Five layouts, every deal solvable, hints, undo and a shuffle that never leaves a dead board. Every tile face
differs by shape and numeral, not by colour alone. Runs on its own **and** as one of the games of
**[Zoltan's Arcade](https://github.com/ZoliQua/Arcade-Game-Center)**.

[![CI](https://github.com/ZoliQua/Mahjong-Solitaire-Game/actions/workflows/ci.yml/badge.svg)](https://github.com/ZoliQua/Mahjong-Solitaire-Game/actions/workflows/ci.yml)
![license](https://img.shields.io/badge/license-MIT-green)
![node](https://img.shields.io/badge/node-%E2%89%A520-339933?logo=node.js&logoColor=white)
![react](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![typescript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

---

## 📑 Table of contents

- [The Zoltan's Arcade family](#%EF%B8%8F-the-zoltans-arcade-family)
- [Features](#-features)
- [Quick start](#-quick-start)
- [Rules](#-rules)
- [Controls](#%EF%B8%8F-controls)
- [Scoring & stats](#-scoring--stats)
- [Autosave & resume](#-autosave--resume)
- [Embedding in Arcade-Game-Center](#-embedding-in-arcade-game-center)
- [Scripts](#-scripts)
- [Architecture](#%EF%B8%8F-architecture)
- [Contributing](#-contributing)
- [License](#%EF%B8%8F-license)

## 🕹️ The Zoltan's Arcade family

Every game is a standalone repo that also plugs into the portal. They share one design system, one scoring model and one save format through the vendored [`src/arcade/`](./src/arcade) kit.

| Game | Repo | Genre |
| --- | --- | --- |
| 🏠 **Arcade portal** | [Arcade-Game-Center](https://github.com/ZoliQua/Arcade-Game-Center) | All games in one place, live demos, stats, leaderboard |
| 🧱 Tetris | [Tetris-Game](https://github.com/ZoliQua/Tetris-Game) | Arcade |
| 🐍 Snake | [Snake-Game](https://github.com/ZoliQua/Snake-Game) | Reflex |
| 🔢 2048 | [2048-Game](https://github.com/ZoliQua/2048-Game) | Puzzle |
| 🟡 Pac-Man | [Pac-Man-Game](https://github.com/ZoliQua/Pac-Man-Game) | Maze |
| ⚫ Gomoku | [Gomoku-Game](https://github.com/ZoliQua/Gomoku-Game) | Strategy |
| 🦷 Tic-Tac-Toe | [Tic-Tac-Toe-Game](https://github.com/ZoliQua/Tic-Tac-Toe-Game) | Duel |
| 🏓 Breakout | [Breakout-Game](https://github.com/ZoliQua/Breakout-Game) | Paddle |
| 👾 Space Invaders | [Space-Invaders-Game](https://github.com/ZoliQua/Space-Invaders-Game) | Shooter |
| 🔴 Connect Four | [Connect-Four-Game](https://github.com/ZoliQua/Connect-Four-Game) | Duel |
| 🔩 Nut Sort | [Nut-Sort-Game](https://github.com/ZoliQua/Nut-Sort-Game) | Sorting |
| 🃏 Texas Hold'em | [Texas-Holdem-Game](https://github.com/ZoliQua/Texas-Holdem-Game) | Cards |
| 💣 Minesweeper | [Minesweeper-Game](https://github.com/ZoliQua/Minesweeper-Game) | Logic |
| ♠️ Solitaire | [Solitaire-Game](https://github.com/ZoliQua/Solitaire-Game) | Cards |
| 🎴 Ulti | [Ulti-Game](https://github.com/ZoliQua/Ulti-Game) | Cards |
| 🂡 Snapszer | [Snapszer-Game](https://github.com/ZoliQua/Snapszer-Game) | Cards |
| ♟️ Checkers | [Checkers-Game](https://github.com/ZoliQua/Checkers-Game) | Strategy |
| 🔳 Sudoku | [Sudoku-Game](https://github.com/ZoliQua/Sudoku-Game) | Logic |
| 🖼️ Nonogram | [Nonogram-Game](https://github.com/ZoliQua/Nonogram-Game) | Logic |
| 🌓 Reversi | [Reversi-Game](https://github.com/ZoliQua/Reversi-Game) | Strategy |
| 🀫 **Mahjong Solitaire** (this repo) | [Mahjong-Solitaire-Game](https://github.com/ZoliQua/Mahjong-Solitaire-Game) | Puzzle |
| 🔤 Word Guess | [Word-Guess-Game](https://github.com/ZoliQua/Word-Guess-Game) | Word |
| ⭕ Mill | [Mill-Game](https://github.com/ZoliQua/Mill-Game) | Strategy |
| 🎲 Dice Poker | [Dice-Poker-Game](https://github.com/ZoliQua/Dice-Poker-Game) | Dice |
| 🚀 Missile Defence | [Missile-Defense-Game](https://github.com/ZoliQua/Missile-Defense-Game) | Shooter |

## ✨ Features

- 🀄 **Classic Mahjong Solitaire**: 144 tiles (three suits of nine ranks, four winds, three dragons, four flowers, four seasons) in stacked layers; take two free, matching tiles at a time
- 🗺️ **Five layouts**: Turtle (144 tiles), Pyramid (144), Fortress (128), Bridge (64) and Cross (62); your last layout is remembered
- 🎲 **Every deal is solvable**: boards are dealt by playing a clearing order backwards from a seeded random generator
- 🔀 **Shuffle** keeps the position solvable, even when the only pair left is stacked one on the other (it costs points); when no free pair is left the game says so and offers Shuffle or End game
- 💡 **Hint** (a dashed, pulsing outline on a free pair), **Undo** and a **Show free tiles** outline
- 👁️ **Colour-blind friendly**: every face has its own shape and printed numeral or name, tint only adds to it; free tiles can be outlined, a selected tile is lifted with a thick outline, a hint is dashed
- 🖱️ **Click or tap** a free tile and then its twin; every tile is a real button with a label (`Circles 3, free`)
- 📱 **Phone-friendly**: the board fits 375 px wide without horizontal scroll
- 📖 **Rules** button: goal (with a diagram of one free and one blocked tile), how to play, the rules, scoring with every number, dental mode and, on phones, the touch controls
- 🏁 **Finish early**: ends the game after a confirm and ranks the score shown (even 0)
- ⛶ **Full screen**: the game fills the screen (on iPhone a full-screen layout; Share → Add to Home Screen hides the browser bars)
- 🏆 **Unified arcade scoring** shared with the portal, plus a **best score per layout**
- ⏸️ **Pause** (P / Esc, or automatically when the tab is hidden) freezes the game, hides the tiles and stops the clock
- 💾 **Autosave & resume**: the position survives reloads and tab closes
- 🌗 **Dark / light theme** shared with every arcade game (press **T**)
- 🌍 **Three languages**: English, Hungarian and German; switch in the top bar or in the settings (also `?lang=en|hu|de`)
- 🦷 **Dental mode**: a „Fogas mód” / "Dental mode" / „Zahnmodus” toggle in the settings, off by default (or `?dental=1`), shared across the whole arcade: suits become incisors, molars and canines (numerals kept), winds a mirror, probe, brush and floss, dragons a syringe, crown and drill, flowers a smile, seasons toothpaste, a germ, an X-ray and a rinse; the felt turns clinic-blue; presentation only
- 🤖 **Attract-mode demo** (`<MahjongDemo />`): the Bridge layout clears itself, one free pair every 700 ms, then is dealt again
- ⌨️ **Keyboard-first and accessible**: arrow keys move over the free tiles
- 🧪 **Tested**: layouts, solvable deals, freeness, play state, scoring, saves, the face art, the rules diagram against the engine, the demo and component behaviour

## 🚀 Quick start

Requires **Node ≥ 20** and npm.

```bash
git clone https://github.com/ZoliQua/Mahjong-Solitaire-Game.git
cd Mahjong-Solitaire-Game
npm install
npm run dev          # http://localhost:5173
```

Production build: `npm run build && npm run preview`. The build uses relative asset paths, so `dist/` can be served from any sub-folder.

## 🀄 Rules

| | |
| --- | --- |
| Tiles | 144: three suits × nine ranks × 4, four winds × 4, three dragons × 4, four flowers, four seasons |
| Free tile | nothing lies on it, and its left **or** its right side is open |
| A move | select a free tile, then a free tile that matches it; both leave the board |
| Matching | only identical tiles; any flower matches any flower, any season any season |
| Stuck | when no free pair is left, shuffle the remaining tiles (costs points) or end the game |
| Win | the board is clear |

The Bridge and Cross layouts are the quick ones; Turtle and Pyramid are the long ones.

## ⌨️ Controls

| Input | Action |
| --- | --- |
| 🖱️ Click / tap a free tile, then its twin | Take the pair |
| **← → ↑ ↓** | Move over the free tiles |
| **Space** / **Enter** | Select the tile · start · resume · play again |
| **H** | Hint |
| **Z** | Undo |
| **S** | Shuffle |
| **Esc** / **P** | Pause / resume |
| **R** | New game (asks first during a game) |
| **T** | Toggle dark / light theme (standalone page) |

Hotkeys are ignored while you type in a form field or hold Cmd/Ctrl/Alt. **R** stays *New game*, so the **Rules** dialog opens
with its button only.

### 📱 On a phone

Tap a free tile, then its twin. **Full screen** in the Game panel hides everything but the game, and **Rules** has an *On mobile* section.

## 🎯 Scoring & stats

```
10 per pair taken
+ 5 per tile and up to 10 per tile for speed when the board is cleared (full at or under the layout's par time)
− 30 per hint, − 100 per shuffle
```

A perfect game (cleared within par, no hints or shuffles) pays 20 points per tile: 2 880 on Turtle and Pyramid, 1 280 on Bridge.
The score is kept between 0 and 3 000 (the arcade-wide cap for Mahjong, above any real result). **Finish** ends the game after an in-page confirm (outcome
`finished`); the pairs taken stay, minus the costs. The par time is 2.5 s per tile of the layout. Each layout also keeps its own best
(`arcade.mahjong.best`).

The stat strip shows **Score**, **Best** (of the layout), **Tiles** left, **Open pairs** (free matching pairs you can take right now) and **Time**. Every finished
game is recorded by the kit under `arcade.stats.mahjong`.

## 💾 Autosave & resume

The session is the layout, the deal, the tiles taken, the hints and shuffles used and the play time (key `arcade.session.mahjong`,
schema-versioned). A strict validator rejects anything inconsistent. It is saved about once a second, whenever the page is hidden and when
the game unmounts, but only once a pair has been taken. Reloading shows **Welcome back** with the game paused; a pending selection is not
restored and the clock continues. A finished game is never restored; **Discard** next to the *Autosaved* badge drops the save. Your
layout and the Show-free-tiles choice are remembered (`mahjong.setup`).

## 🧩 Embedding in Arcade-Game-Center

```tsx
import { MahjongGame, MahjongDemo } from '@arcade/mahjong';

<MahjongGame
  embedded                                   // hide the page title; the portal shows it
  onGameOver={(score, info) => submitScore('mahjong', score, info)}  // runs with points > 0, and every Finish ({ finished: true }, even at 0)
  onRunEnd={(run) => console.log(run.outcome, run.score)}    // every finished game
  onStatusChange={({ status, score, seconds }) => updateHeader(status, seconds)}
/>
<MahjongDemo active={cardIsVisible} />  // landing-page attract mode
```

Both components follow the shared `ArcadeGameProps` / `ArcadeDemoProps` contract from `src/arcade/types.ts`.
Status mapping: `idle` before the first game of a visit (Start card), `running` while a game is played, `paused` while suspended
(or restored, or while the in-page confirmation or the Rules dialog is open), `gameOver` once the board is clear or the game was finished.

## 🧪 Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Type-check (`tsc -b`) and production build |
| `npm run preview` | Serve the production build |
| `npm run typecheck` | `tsc -b` |
| `npm run lint` | ESLint |
| `npm test` | Vitest (logic + component tests) |
| `npm run check` | lint → typecheck → test → build (what CI runs) |

## 🏗️ Architecture

```
src/
  arcade/                 vendored Zoltan's Arcade kit — do not edit here (see its README)
  logic/                  pure game rules, no React
    tiles.ts              Face, FULL_SET (144), matches
    layouts.ts            the five layouts in half-tile slots
    board.ts              Tile, isFree, Occupancy
    deal.ts rng.ts        solvable deals (reverse play), shuffle, solver; seeded random numbers
    play.ts               PlayState: select, undo, hint, shuffle, movesLeft, cleared
    scoring.ts            mahjongScore, COSTS, MAX_SCORE
    session.ts best.ts    the save shape and its strict validator; best score per layout
    focus.ts              keyboard movement over the free tiles
  components/             Board, TileView (SVG face art), faces (shape / label / name per skin), Setup, DentalToggle
  rules.tsx               Rules dialog sections and the free / blocked diagram (numbers from the scoring constants)
  demo/MahjongDemo.tsx    landing-page attract mode
  MahjongGame.tsx         the embeddable game (ArcadeGameProps)
  i18n.ts                 en / hu / de strings
  App.tsx                 standalone page: <ArcadeShell><MahjongGame/></ArcadeShell>
  main.tsx                entry; loads the shared arcade.css once
  index.ts                package entry used by Arcade-Game-Center
```

## 🤝 Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md), the [Code of Conduct](./CODE_OF_CONDUCT.md) and [SECURITY.md](./SECURITY.md).
Contributors are listed in [CONTRIBUTORS.md](./CONTRIBUTORS.md); changes in [CHANGELOG.md](./CHANGELOG.md).

## ⚖️ License

[MIT](./LICENSE) © 2026 Zoltán Dul

---

<p align="center">Made with ❤️ by Zoltán Dul · part of <a href="https://github.com/ZoliQua/Arcade-Game-Center">Zoltan's Arcade</a></p>
