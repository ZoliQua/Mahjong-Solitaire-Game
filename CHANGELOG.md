# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.0.2] - 2027-01-01

### Changed
- Vendored kit (`src/arcade/`) updated: the registry knows the three new arcade games, Mill, Dice poker and Missile defence,
  with their accent colours and the new Dice tag.
- README (English, German, Hungarian): the Zoltan's Arcade family table lists all twenty-four games.

## [1.0.1] - 2026-12-28

### Fixed
- A picked tile that was also a hint looked unchanged: the hint's dashed outline and pulse overrode the selected outline and
  lift. Selected now wins (solid outline, lift, no pulse, a dashed ring inside keeps the hint visible without colour), and the
  keyboard focus ring sits on the tile itself, so it always shows.
- A shuffle that had to lower the top layer could leave a tile floating over an empty spot. Lowered tiles now only land on
  spots that are fully supported by the layer below (or drop further, down to the floor).
- Enter did not confirm "Start over?" when it was opened with the keyboard from a layout button: the layout buttons are now
  locked while the card waits, like the New game button. Because the button that opened the card is locked, its focus fell
  to the page: the card's "Start over" button now takes the focus, and Cancel (or Esc) gives it back to the layout or New game
  button that opened it.
- The score texts said "up to 3000 points"; they now state the real maximum (20 points per tile: 2,880 on Turtle and Pyramid,
  1,280 on Bridge). The 3000 portal cap is unchanged.
- The "Moves" stat (free matching pairs right now) read like moves made: it is now "Open pairs" / "Szabad pár" / "Freie Paare",
  and the German "Bestwert" label, cut off on phones, is "Rekord". No stat label is cut off at 375 px. The German result texts,
  rules and README say "Rekord" too, as the stat does (they still said "Bestwert").
- Phones: the felt runs edge to edge, so Turtle tiles are about 23 px wide at 375 px instead of 21 px, with no horizontal scroll.
- Saves whose tile ids do not match their positions are rejected.
- Wording: German dental diagram ("Zahnsteine" meant tartar), Hungarian goal, board label and flat-layout wording, and a pass
  over the Hungarian and German texts.
- Vendored kit (`src/arcade/`) updated: on phones (up to 640 px) a long stat label wraps to two lines and its column widens to
  fit it, instead of being cut off with an ellipsis; the German “best” label is “Rekord” (“Bestwert” was cut off at 375 px).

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
