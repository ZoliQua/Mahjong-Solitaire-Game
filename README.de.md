# 🀄 Mahjong-Solitär

[English](README.md) · **Deutsch** · [Magyar](README.hu.md)

Ein typsicheres Mahjong-Solitär mit **React 18**, **Vite** und **TypeScript**: räume ein gestapeltes Brett aus 144 Steinen ab, indem du
freie, gleiche Steine paarweise wegnimmst. Fünf Layouts, jede Verteilung ist lösbar, Tipp, Zurücknehmen und ein Mischen, das nie ein totes
Brett hinterlässt. Jeder Stein unterscheidet sich in Form und Zahl, nicht nur in der Farbe. Läuft eigenständig **und** als eines der
Spiele von **[Zoltan's Arcade](https://github.com/ZoliQua/Arcade-Game-Center)**.

[![CI](https://github.com/ZoliQua/Mahjong-Solitaire-Game/actions/workflows/ci.yml/badge.svg)](https://github.com/ZoliQua/Mahjong-Solitaire-Game/actions/workflows/ci.yml)
![license](https://img.shields.io/badge/license-MIT-green)
![node](https://img.shields.io/badge/node-%E2%89%A520-339933?logo=node.js&logoColor=white)
![react](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![typescript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

---

## 📑 Inhalt

- [Die Zoltan's-Arcade-Familie](#%EF%B8%8F-die-zoltans-arcade-familie)
- [Funktionen](#-funktionen)
- [Schnellstart](#-schnellstart)
- [Regeln](#-regeln)
- [Steuerung](#%EF%B8%8F-steuerung)
- [Wertung und Statistik](#-wertung-und-statistik)
- [Automatisches Speichern und Fortsetzen](#-automatisches-speichern-und-fortsetzen)
- [Einbindung in Arcade-Game-Center](#-einbindung-in-arcade-game-center)
- [Skripte](#-skripte)
- [Aufbau](#%EF%B8%8F-aufbau)
- [Mitmachen](#-mitmachen)
- [Lizenz](#%EF%B8%8F-lizenz)

## 🕹️ Die Zoltan's-Arcade-Familie

Jedes Spiel ist ein eigenständiges Repository, das sich auch in das Portal einfügt. Alle teilen über das mitgelieferte Kit [`src/arcade/`](./src/arcade) ein Designsystem, ein Wertungsmodell und ein Speicherformat.

| Spiel | Repository | Genre |
| --- | --- | --- |
| 🏠 **Arcade-Portal** | [Arcade-Game-Center](https://github.com/ZoliQua/Arcade-Game-Center) | Alle Spiele an einem Ort, Live-Demos, Statistik, Bestenliste |
| 🧱 Tetris | [Tetris-Game](https://github.com/ZoliQua/Tetris-Game) | Arcade |
| 🐍 Snake | [Snake-Game](https://github.com/ZoliQua/Snake-Game) | Reaktion |
| 🔢 2048 | [2048-Game](https://github.com/ZoliQua/2048-Game) | Puzzle |
| 🟡 Pac-Man | [Pac-Man-Game](https://github.com/ZoliQua/Pac-Man-Game) | Labyrinth |
| ⚫ Gomoku | [Gomoku-Game](https://github.com/ZoliQua/Gomoku-Game) | Strategie |
| 🦷 Tic-Tac-Toe | [Tic-Tac-Toe-Game](https://github.com/ZoliQua/Tic-Tac-Toe-Game) | Duell |
| 🏓 Breakout | [Breakout-Game](https://github.com/ZoliQua/Breakout-Game) | Schläger |
| 👾 Space Invaders | [Space-Invaders-Game](https://github.com/ZoliQua/Space-Invaders-Game) | Shooter |
| 🔴 Connect Four | [Connect-Four-Game](https://github.com/ZoliQua/Connect-Four-Game) | Duell |
| 🔩 Nut Sort | [Nut-Sort-Game](https://github.com/ZoliQua/Nut-Sort-Game) | Sortieren |
| 🃏 Texas Hold'em | [Texas-Holdem-Game](https://github.com/ZoliQua/Texas-Holdem-Game) | Karten |
| 💣 Minesweeper | [Minesweeper-Game](https://github.com/ZoliQua/Minesweeper-Game) | Logik |
| ♠️ Solitaire | [Solitaire-Game](https://github.com/ZoliQua/Solitaire-Game) | Karten |
| 🎴 Ulti | [Ulti-Game](https://github.com/ZoliQua/Ulti-Game) | Karten |
| 🂡 Snapszer | [Snapszer-Game](https://github.com/ZoliQua/Snapszer-Game) | Karten |
| ♟️ Dame | [Checkers-Game](https://github.com/ZoliQua/Checkers-Game) | Strategie |
| 🔳 Sudoku | [Sudoku-Game](https://github.com/ZoliQua/Sudoku-Game) | Logik |
| 🖼️ Nonogramm | [Nonogram-Game](https://github.com/ZoliQua/Nonogram-Game) | Logik |
| 🌓 Reversi | [Reversi-Game](https://github.com/ZoliQua/Reversi-Game) | Strategie |
| 🀫 **Mahjong-Solitär** (dieses Repo) | [Mahjong-Solitaire-Game](https://github.com/ZoliQua/Mahjong-Solitaire-Game) | Puzzle |
| 🔤 Worträtsel | [Word-Guess-Game](https://github.com/ZoliQua/Word-Guess-Game) | Wortspiel |
| ⭕ Mühle | [Mill-Game](https://github.com/ZoliQua/Mill-Game) | Strategie |
| 🎲 Würfelpoker | [Dice-Poker-Game](https://github.com/ZoliQua/Dice-Poker-Game) | Würfel |
| 🚀 Raketenabwehr | [Missile-Defense-Game](https://github.com/ZoliQua/Missile-Defense-Game) | Shooter |

## ✨ Funktionen

- 🀄 **Klassisches Mahjong-Solitär**: 144 Steine (drei Farben mit neun Werten, vier Winde, drei Drachen, vier Blumen, vier Jahreszeiten) in gestapelten Schichten; du nimmst je zwei freie, gleiche Steine weg
- 🗺️ **Fünf Layouts**: Schildkröte (144 Steine), Pyramide (144), Festung (128), Brücke (64) und Kreuz (62); dein letztes Layout wird gemerkt
- 🎲 **Jede Verteilung ist lösbar**: Das Brett wird verteilt, indem eine Räumungsreihenfolge rückwärts gespielt wird, aus einem Zufallsgenerator mit Startwert
- 🔀 **Mischen** hinterlässt eine lösbare Stellung, auch wenn das letzte Paar aufeinander liegt (es kostet Punkte); gibt es kein freies Paar mehr, sagt das Spiel es und bietet Mischen oder Spiel beenden an
- 💡 **Tipp** (gestrichelter, pulsierender Rand um ein freies Paar), **Zurücknehmen** und **Freie Steine umranden**
- 👁️ **Farbenblind-freundlich**: Jedes Steinbild hat eine eigene Form und eine aufgedruckte Zahl oder einen Namen, die Tönung kommt nur dazu; freie Steine lassen sich umranden, ein gewählter Stein hebt sich mit dickem Rand ab, ein Tipp ist gestrichelt
- 🖱️ **Klicken oder tippen** auf einen freien Stein und dann auf seinen Zwilling; jeder Stein ist ein echter Button mit Beschriftung (`Kreise 3, frei`)
- 📱 **Handyfreundlich**: Das Brett passt bei 375 px Breite ohne horizontales Scrollen
- 📖 **Regeln**-Button: Ziel (mit einem Diagramm eines freien und eines blockierten Steins), Spielweise, Regeln, Wertung mit allen Zahlen, Zahnmodus und am Handy die Touch-Bedienung
- 🏁 **Vorzeitig beenden**: beendet das Spiel nach einer Bestätigung und wertet die angezeigten Punkte (auch 0)
- ⛶ **Vollbild**: Das Spiel füllt den Bildschirm (auf dem iPhone ein Vollbild-Layout; Teilen → Zum Home-Bildschirm blendet die Browserleisten aus)
- 🏆 **Einheitliche Arcade-Wertung** mit dem Portal, dazu ein **Rekord pro Layout**
- ⏸️ **Pause** (P / Esc, oder automatisch bei verborgenem Tab) hält das Spiel an, verdeckt die Steine und stoppt die Uhr
- 💾 **Automatisches Speichern und Fortsetzen**: Die Stellung übersteht Neuladen und Schließen des Tabs
- 🌗 **Dunkles / helles Thema** wie in allen Arcade-Spielen (Taste **T**)
- 🌍 **Drei Sprachen**: Englisch, Ungarisch und Deutsch; Umschalten in der Kopfleiste oder in den Einstellungen (auch `?lang=en|hu|de`)
- 🦷 **Zahnmodus**: Schalter „Zahnmodus” / "Dental mode" / „Fogas mód” in den Einstellungen, standardmäßig aus (oder `?dental=1`), im ganzen Arcade geteilt: Die Farben werden zu Schneidezähnen, Backenzähnen und Eckzähnen (Zahlen bleiben), die Winde zu Spiegel, Sonde, Bürste und Zahnseide, die Drachen zu Spritze, Krone und Bohrer, die Blumen zu einem Lächeln, die Jahreszeiten zu Zahnpasta, Keim, Röntgenbild und Mundspülung; der Filz wird klinikblau; nur die Darstellung
- 🤖 **Demo-Modus** (`<MahjongDemo />`): Das Layout Brücke räumt sich selbst ab, alle 700 ms ein freies Paar, und wird dann neu verteilt
- ⌨️ **Tastaturfreundlich und barrierearm**: Die Pfeiltasten laufen über die freien Steine
- 🧪 **Getestet**: Layouts, lösbare Verteilungen, Freiheit, Spielzustand, Wertung, Speicherstände, die Steinbilder, das Regel-Diagramm gegen die Spiellogik, die Demo und das Verhalten der Komponenten

## 🚀 Schnellstart

Benötigt **Node ≥ 20** und npm.

```bash
git clone https://github.com/ZoliQua/Mahjong-Solitaire-Game.git
cd Mahjong-Solitaire-Game
npm install
npm run dev          # http://localhost:5173
```

Produktions-Build: `npm run build && npm run preview`. Der Build nutzt relative Pfade, `dist/` lässt sich also aus jedem Unterordner ausliefern.

## 🀄 Regeln

| | |
| --- | --- |
| Steine | 144: drei Farben × neun Werte × 4, vier Winde × 4, drei Drachen × 4, vier Blumen, vier Jahreszeiten |
| Freier Stein | nichts liegt auf ihm, und seine linke **oder** rechte Seite ist offen |
| Ein Zug | wähle einen freien Stein, dann einen dazu passenden freien Stein; beide verschwinden |
| Passend | nur gleiche Steine; jede Blume passt zu jeder Blume, jede Jahreszeit zu jeder Jahreszeit |
| Festgefahren | gibt es kein freies Paar mehr, mische die restlichen Steine (kostet Punkte) oder beende das Spiel |
| Sieg | das Brett ist leer |

Brücke und Kreuz sind die schnellen Layouts; Schildkröte und Pyramide die langen.

## ⌨️ Steuerung

| Eingabe | Aktion |
| --- | --- |
| 🖱️ Klick / Tipp auf einen freien Stein, dann auf seinen Zwilling | Das Paar nehmen |
| **← → ↑ ↓** | Über die freien Steine laufen |
| **Leertaste** / **Enter** | Stein wählen · starten · fortsetzen · nochmal spielen |
| **H** | Tipp |
| **Z** | Zurücknehmen |
| **S** | Mischen |
| **Esc** / **P** | Pause / fortsetzen |
| **R** | Neues Spiel (fragt während eines Spiels nach) |
| **T** | Dunkles / helles Thema wechseln (eigenständige Seite) |

Tastenkürzel werden ignoriert, solange du in ein Formularfeld tippst oder Cmd/Strg/Alt hältst. **R** bleibt *Neues Spiel*, daher öffnet sich
der **Regeln**-Dialog nur über seinen Button.

### 📱 Am Handy

Tippe auf einen freien Stein, dann auf seinen Zwilling. **Vollbild** im Spiel-Panel blendet alles außer dem Spiel aus, und **Regeln** hat
einen Abschnitt *Am Handy*.

## 🎯 Wertung und Statistik

```
10 pro genommenem Paar
+ beim Räumen des Bretts 5 pro Stein und bis zu 10 pro Stein für Tempo (voll innerhalb der Richtzeit des Layouts)
− 30 pro Tipp, − 100 pro Mischen
```

Ein perfektes Spiel (innerhalb der Richtzeit, ohne Tipps und Mischen) bringt 20 Punkte pro Stein: 2 880 auf Schildkröte und Pyramide,
1 280 auf der Brücke. Die Punktzahl bleibt zwischen 0 und 3 000 (die Arcade-Obergrenze für Mahjong, über jedem echten Ergebnis). **Beenden** beendet das Spiel nach einer Bestätigung auf der
Seite (Ergebnis `finished`); die Punkte der genommenen Paare bleiben, abzüglich der Kosten. Die Richtzeit beträgt 2,5 s pro Stein.
Jedes Layout hat außerdem seinen eigenen Rekord (`arcade.mahjong.best`).

Die Statistikleiste zeigt **Punkte**, **Rekord** (des Layouts), verbleibende **Steine**, **Freie Paare** (gleiche Paare, die gerade genommen werden können) und **Zeit**.
Jedes beendete Spiel wird vom Kit unter `arcade.stats.mahjong` erfasst.

## 💾 Automatisches Speichern und Fortsetzen

Die Sitzung besteht aus Layout, Verteilung, genommenen Steinen, benutzten Tipps und Mischvorgängen und der Spielzeit (Schlüssel
`arcade.session.mahjong`, mit Schema-Version). Ein strenger Prüfer weist jede inkonsistente Sicherung ab. Gespeichert wird etwa einmal pro
Sekunde, sobald die Seite verborgen wird und beim Beenden des Spiels, aber erst nach dem ersten genommenen Paar. Nach dem Neuladen erscheint
**Willkommen zurück** mit pausiertem Spiel; eine offene Auswahl wird nicht wiederhergestellt, die Uhr läuft weiter. Ein beendetes Spiel wird
nie wiederhergestellt; **Verwerfen** neben dem Badge *Automatisch gespeichert* löscht die Sicherung. Dein Layout und die Wahl
„Freie Steine umranden” werden gemerkt (`mahjong.setup`).

## 🧩 Einbindung in Arcade-Game-Center

```tsx
import { MahjongGame, MahjongDemo } from '@arcade/mahjong';

<MahjongGame
  embedded                                   // Seitentitel ausblenden; das Portal zeigt ihn
  onGameOver={(score, info) => submitScore('mahjong', score, info)}  // läuft bei Punkten > 0 und bei jedem Beenden ({ finished: true }, auch bei 0)
  onRunEnd={(run) => console.log(run.outcome, run.score)}    // jedes beendete Spiel
  onStatusChange={({ status, score, seconds }) => updateHeader(status, seconds)}
/>
<MahjongDemo active={cardIsVisible} />  // Demo-Modus für die Startseite
```

Beide Komponenten folgen dem gemeinsamen Vertrag `ArcadeGameProps` / `ArcadeDemoProps` aus `src/arcade/types.ts`.
Statuszuordnung: `idle` vor dem ersten Spiel eines Besuchs (Startkarte), `running` während des Spiels, `paused` bei Unterbrechung
(oder nach Wiederherstellung, oder solange die Bestätigung auf der Seite oder der Regeln-Dialog offen ist), `gameOver`, sobald das Brett
leer ist oder das Spiel beendet wurde.

## 🧪 Skripte

| Skript | Zweck |
| --- | --- |
| `npm run dev` | Vite-Entwicklungsserver |
| `npm run build` | Typprüfung (`tsc -b`) und Produktions-Build |
| `npm run preview` | Den Produktions-Build ausliefern |
| `npm run typecheck` | `tsc -b` |
| `npm run lint` | ESLint |
| `npm test` | Vitest (Logik- und Komponententests) |
| `npm run check` | lint → typecheck → test → build (das führt die CI aus) |

## 🏗️ Aufbau

```
src/
  arcade/                 mitgeliefertes Zoltan's-Arcade-Kit — hier nicht bearbeiten (siehe dessen README)
  logic/                  reine Spielregeln, ohne React
    tiles.ts              Face, FULL_SET (144), matches
    layouts.ts            die fünf Layouts in Halbstein-Plätzen
    board.ts              Tile, isFree, Occupancy
    deal.ts rng.ts        lösbare Verteilungen (Rückwärtsspiel), Mischen, Löser; Zufallszahlen mit Startwert
    play.ts               PlayState: Auswahl, Zurücknehmen, Tipp, Mischen, movesLeft, cleared
    scoring.ts            mahjongScore, COSTS, MAX_SCORE
    session.ts best.ts    Form des Speicherstands und sein strenger Prüfer; Rekord pro Layout
    focus.ts              Tastaturbewegung über die freien Steine
  components/             Board, TileView (SVG-Steinbild), faces (Form / Beschriftung / Name je Skin), Setup, DentalToggle
  rules.tsx               Abschnitte des Regeln-Dialogs und das Diagramm freier / blockierter Stein (Zahlen aus den Wertungskonstanten)
  demo/MahjongDemo.tsx    Demo-Modus für die Startseite
  MahjongGame.tsx         das einbettbare Spiel (ArcadeGameProps)
  i18n.ts                 Texte en / hu / de
  App.tsx                 eigenständige Seite: <ArcadeShell><MahjongGame/></ArcadeShell>
  main.tsx                Einstieg; lädt die gemeinsame arcade.css einmal
  index.ts                Paket-Einstieg für Arcade-Game-Center
```

## 🤝 Mitmachen

Siehe [CONTRIBUTING.md](./CONTRIBUTING.md), den [Verhaltenskodex](./CODE_OF_CONDUCT.md) und [SECURITY.md](./SECURITY.md).
Mitwirkende stehen in [CONTRIBUTORS.md](./CONTRIBUTORS.md), Änderungen in [CHANGELOG.md](./CHANGELOG.md).

## ⚖️ Lizenz

[MIT](./LICENSE) © 2026 Zoltán Dul

---

<p align="center">Mit ❤️ gemacht von Zoltán Dul · Teil von <a href="https://github.com/ZoliQua/Arcade-Game-Center">Zoltan's Arcade</a></p>
