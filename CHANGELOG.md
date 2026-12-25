# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.0.0] - 2026-12-25

First release.

### Added
- Mahjong Solitaire with 144 tiles in five layouts (Turtle, Pyramid, Fortress, Bridge, Cross); every deal is solvable, and a
  shuffle always leaves a solvable position, even when the only pair left is stacked one on the other.
- Hint, undo, a "Show free tiles" outline and a "no more moves" banner offering Shuffle or End game.
- Unified arcade scoring (cap 3 000) with a best score per layout, Finish early, pause, autosave and resume (a pending selection is
  not restored, the clock continues).
- Rules dialog with a diagram of one free and one blocked tile, checked against the engine, and every scoring number.
- Dental mode: suits become incisors, molars and canines (numerals kept), winds a mirror, probe, brush and floss, dragons a
  syringe, crown and drill, flowers a smile, seasons toothpaste, a germ, an X-ray and a rinse; clinic-blue felt. Every face differs
  by shape, so colour is never the only cue.
- Languages: English, Hungarian and German; switching mid-game keeps the board, the selection and the clock.
- `<MahjongDemo />` for the portal landing page: the Bridge layout clears itself one free pair per 700 ms and is dealt again;
  no input, no stats, no saves, frozen while inactive.
- `README.md`, `README.hu.md`, `README.de.md`, community files and CI.
