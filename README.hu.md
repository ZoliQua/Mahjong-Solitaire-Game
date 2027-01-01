# 🀄 Mahjong pasziánsz

[English](README.md) · [Deutsch](README.de.md) · **Magyar**

Típusbiztos Mahjong pasziánsz **React 18**, **Vite** és **TypeScript** alapokon: bontsd le a legfeljebb 144 lapból álló, egymásra rakott elrendezést úgy,
hogy a szabad, egyező lapokat párosával leveszed. Öt elrendezés, minden leosztás megoldható, tipp, visszavonás és egy keverés, amely soha
nem hagy holtpontot. Minden lap alakjával és számával különbözik, nem csupán a színével. Önállóan is fut, **és** a
**[Zoltan's Arcade](https://github.com/ZoliQua/Arcade-Game-Center)** egyik játéka.

[![CI](https://github.com/ZoliQua/Mahjong-Solitaire-Game/actions/workflows/ci.yml/badge.svg)](https://github.com/ZoliQua/Mahjong-Solitaire-Game/actions/workflows/ci.yml)
![license](https://img.shields.io/badge/license-MIT-green)
![node](https://img.shields.io/badge/node-%E2%89%A520-339933?logo=node.js&logoColor=white)
![react](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![typescript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

---

## 📑 Tartalom

- [A Zoltan's Arcade család](#%EF%B8%8F-a-zoltans-arcade-család)
- [Funkciók](#-funkciók)
- [Gyors kezdés](#-gyors-kezdés)
- [Szabályok](#-szabályok)
- [Irányítás](#%EF%B8%8F-irányítás)
- [Pontozás és statisztika](#-pontozás-és-statisztika)
- [Automatikus mentés és folytatás](#-automatikus-mentés-és-folytatás)
- [Beágyazás az Arcade-Game-Centerbe](#-beágyazás-az-arcade-game-centerbe)
- [Szkriptek](#-szkriptek)
- [Felépítés](#%EF%B8%8F-felépítés)
- [Közreműködés](#-közreműködés)
- [Licenc](#%EF%B8%8F-licenc)

## 🕹️ A Zoltan's Arcade család

Minden játék önálló repó, amely a portálba is beépül. A mellékelt [`src/arcade/`](./src/arcade) készleten keresztül közös a dizájnrendszerük, a pontozásuk és a mentési formátumuk.

| Játék | Repó | Műfaj |
| --- | --- | --- |
| 🏠 **Arcade-portál** | [Arcade-Game-Center](https://github.com/ZoliQua/Arcade-Game-Center) | Minden játék egy helyen, élő demók, statisztika, ranglista |
| 🧱 Tetris | [Tetris-Game](https://github.com/ZoliQua/Tetris-Game) | Arcade |
| 🐍 Snake | [Snake-Game](https://github.com/ZoliQua/Snake-Game) | Reflex |
| 🔢 2048 | [2048-Game](https://github.com/ZoliQua/2048-Game) | Fejtörő |
| 🟡 Pac-Man | [Pac-Man-Game](https://github.com/ZoliQua/Pac-Man-Game) | Labirintus |
| ⚫ Gomoku | [Gomoku-Game](https://github.com/ZoliQua/Gomoku-Game) | Stratégia |
| 🦷 Tic-Tac-Toe | [Tic-Tac-Toe-Game](https://github.com/ZoliQua/Tic-Tac-Toe-Game) | Párbaj |
| 🏓 Breakout | [Breakout-Game](https://github.com/ZoliQua/Breakout-Game) | Ütős |
| 👾 Space Invaders | [Space-Invaders-Game](https://github.com/ZoliQua/Space-Invaders-Game) | Lövöldözős |
| 🔴 Connect Four | [Connect-Four-Game](https://github.com/ZoliQua/Connect-Four-Game) | Párbaj |
| 🔩 Nut Sort | [Nut-Sort-Game](https://github.com/ZoliQua/Nut-Sort-Game) | Rendezős |
| 🃏 Texas Hold'em | [Texas-Holdem-Game](https://github.com/ZoliQua/Texas-Holdem-Game) | Kártya |
| 💣 Minesweeper | [Minesweeper-Game](https://github.com/ZoliQua/Minesweeper-Game) | Logikai |
| ♠️ Solitaire | [Solitaire-Game](https://github.com/ZoliQua/Solitaire-Game) | Kártya |
| 🎴 Ulti | [Ulti-Game](https://github.com/ZoliQua/Ulti-Game) | Kártya |
| 🂡 Snapszer | [Snapszer-Game](https://github.com/ZoliQua/Snapszer-Game) | Kártya |
| ♟️ Dáma | [Checkers-Game](https://github.com/ZoliQua/Checkers-Game) | Stratégia |
| 🔳 Szudoku | [Sudoku-Game](https://github.com/ZoliQua/Sudoku-Game) | Logikai |
| 🖼️ Nonogram | [Nonogram-Game](https://github.com/ZoliQua/Nonogram-Game) | Logikai |
| 🌓 Reversi | [Reversi-Game](https://github.com/ZoliQua/Reversi-Game) | Stratégia |
| 🀫 **Mahjong pasziánsz** (ez a repó) | [Mahjong-Solitaire-Game](https://github.com/ZoliQua/Mahjong-Solitaire-Game) | Logikai |
| 🔤 Szókitaláló | [Word-Guess-Game](https://github.com/ZoliQua/Word-Guess-Game) | Szójáték |
| ⭕ Malom | [Mill-Game](https://github.com/ZoliQua/Mill-Game) | Stratégia |
| 🎲 Kockapóker | [Dice-Poker-Game](https://github.com/ZoliQua/Dice-Poker-Game) | Kocka |
| 🚀 Rakétavédelem | [Missile-Defense-Game](https://github.com/ZoliQua/Missile-Defense-Game) | Lövöldözős |

## ✨ Funkciók

- 🀄 **Klasszikus Mahjong pasziánsz**: 144 lap (három szín kilenc értékkel, négy szél, három sárkány, négy virág, négy évszak) egymásra rakott rétegekben; egyszerre két szabad, egyező lapot veszel le
- 🗺️ **Öt elrendezés**: Teknős (144 lap), Piramis (144), Erőd (128), Híd (64) és Kereszt (62); az utolsó elrendezésed megmarad
- 🎲 **Minden leosztás megoldható**: a táblát úgy osztja ki a program, hogy egy lebontási sorrendet játszik vissza fordítva, seedelt véletlenszám-generátorból
- 🔀 A **Keverés** megoldható állást hagy, akkor is, ha az egyetlen megmaradt pár egymáson fekszik (pontba kerül); ha nincs több szabad pár, a játék szól, és Keverést vagy a játék befejezését kínálja
- 💡 **Tipp** (szaggatott, pulzáló körvonal egy szabad páron), **Visszavonás** és **Szabad lapok kiemelése** körvonallal
- 👁️ **Színtévesztőknek is jó**: minden laparcnak saját alakja és nyomtatott száma vagy neve van, a színezés csak ráerősít; a szabad lapok körvonalazhatók, a kijelölt lap kiemelkedik vastag körvonallal, a tipp szaggatott
- 🖱️ **Kattints vagy koppints** egy szabad lapra, majd a párjára; minden lap valódi gomb, felirattal (`Körök 3, szabad`)
- 📱 **Telefonbarát**: a tábla 375 px szélesen is elfér vízszintes görgetés nélkül
- 📖 **Szabályok** gomb: cél (egy szabad és egy zárt lap ábrájával), játékmenet, szabályok, pontozás minden számmal, fogas mód és telefonon az érintős vezérlés
- 🏁 **Idő előtti befejezés**: megerősítés után véget vet a játéknak, és a mutatott pontot rangsorolja (0-t is)
- ⛶ **Teljes képernyő**: a játék kitölti a képernyőt (iPhone-on teljes képernyős elrendezés; Megosztás → Főképernyőhöz adás elrejti a böngészősávokat)
- 🏆 **Egységes arcade-pontozás** a portállal közösen, plusz **elrendezésenkénti rekord**
- ⏸️ **Szünet** (P / Esc, vagy automatikusan, ha a lap rejtett) megállítja a játékot, elrejti a lapokat és megállítja az órát
- 💾 **Automatikus mentés és folytatás**: az állás túléli az újratöltést és a lap bezárását
- 🌗 **Sötét / világos téma** az összes arcade-játékkal közösen (nyomd meg a **T**-t)
- 🌍 **Három nyelv**: angol, magyar és német; váltás a felső sávban vagy a beállításokban (`?lang=en|hu|de` is)
- 🦷 **Fogas mód**: „Fogas mód” / "Dental mode" / „Zahnmodus” kapcsoló a beállításokban, alapból kikapcsolva (vagy `?dental=1`), az egész arcade-on közös: a színek metszőfogak, őrlők és szemfogak lesznek (a számok megmaradnak), a szelek tükör, szonda, kefe és fogselyem, a sárkányok fecskendő, korona és fúró, a virág egy mosoly, az évszakok fogkrém, baktérium, röntgen és szájvíz; a posztó klinikakék lesz; csak megjelenés
- 🤖 **Bemutató mód** (`<MahjongDemo />`): a Híd elrendezés magától lebomlik, 700 ms-onként egy szabad pár, majd újra kiosztja magát
- ⌨️ **Billentyűzetbarát és akadálymentes**: a nyilak a szabad lapokon léptetnek
- 🧪 **Tesztelt**: elrendezések, megoldható leosztások, szabadság, játékállapot, pontozás, mentések, a lapok rajza, a szabályábra a játékmotorral szemben, a bemutató és a komponensek viselkedése

## 🚀 Gyors kezdés

**Node ≥ 20** és npm szükséges.

```bash
git clone https://github.com/ZoliQua/Mahjong-Solitaire-Game.git
cd Mahjong-Solitaire-Game
npm install
npm run dev          # http://localhost:5173
```

Éles build: `npm run build && npm run preview`. A build relatív elérési utakat használ, így a `dist/` bármelyik almappából kiszolgálható.

## 🀄 Szabályok

| | |
| --- | --- |
| Lapok | 144: három szín × kilenc érték × 4, négy szél × 4, három sárkány × 4, négy virág, négy évszak |
| Szabad lap | nincs rajta semmi, és a bal **vagy** a jobb oldala szabad |
| Egy lépés | jelölj ki egy szabad lapot, majd egy hozzá egyező szabad lapot; mindkettő lekerül |
| Párosítás | csak egyforma lapok; bármelyik virág bármelyik virággal, bármelyik évszak bármelyik évszakkal párosítható |
| Elakadás | ha nincs több szabad pár, keverd meg a megmaradt lapokat (pontba kerül), vagy fejezd be a játékot |
| Győzelem | a tábla üres |

A Híd és a Kereszt a gyors elrendezések; a Teknős és a Piramis a hosszúak.

## ⌨️ Irányítás

| Bevitel | Művelet |
| --- | --- |
| 🖱️ Kattintás / koppintás egy szabad lapra, majd a párjára | A pár levétele |
| **← → ↑ ↓** | Mozgás a szabad lapok között |
| **Szóköz** / **Enter** | A lap kijelölése · indítás · folytatás · új játszma |
| **H** | Tipp |
| **Z** | Visszavonás |
| **S** | Keverés |
| **Esc** / **P** | Szünet / folytatás |
| **R** | Új játék (játék közben előtte rákérdez) |
| **T** | Sötét / világos téma váltása (önálló oldalon) |

A gyorsbillentyűket figyelmen kívül hagyja, ha űrlapmezőbe írsz, vagy Cmd/Ctrl/Alt le van nyomva. Az **R** marad az *Új játék*, ezért a
**Szabályok** ablak csak a gombjával nyílik.

### 📱 Telefonon

Koppints egy szabad lapra, majd a párjára. A Játék panel **Teljes képernyő** gombja elrejt mindent a játékon kívül, a **Szabályok** pedig
tartalmaz egy *Mobilon* részt.

## 🎯 Pontozás és statisztika

```
10 pont minden levett párért
+ a tábla lebontásakor laponként 5, a gyorsaságért laponként legfeljebb 10 (teljes az elrendezés alapidején belül)
− 30 egy tippért, − 100 egy keverésért
```

Egy hibátlan játszma (alapidőn belül, tipp és keverés nélkül) laponként 20 pontot ér: a Teknősön és a Piramison 2 880-at, a Hídon
1 280-at. A pontszám 0 és 3 000 között marad (a Mahjong arcade-szintű plafonja, minden valós eredmény felett). A **Befejezés** az oldalon megjelenő megerősítés után vet véget
a játéknak (kimenet: `finished`); a levett párok pontjai megmaradnak, levonva a költségeket. Az alapidő laponként 2,5 mp. Minden
elrendezésnek külön rekordja is van (`arcade.mahjong.best`).

A statisztikasáv a **Pont**, a **Rekord** (az elrendezésé), a hátralévő **Lapok**, a **Szabad pár** (az éppen levehető, egyező párok száma) és az **Idő**
értékét mutatja. Minden befejezett játékot a készlet rögzít az `arcade.stats.mahjong` kulcs alatt.

## 💾 Automatikus mentés és folytatás

A munkamenet az elrendezés, a leosztás, a levett lapok, a használt tippek és keverések és a játékidő (kulcs: `arcade.session.mahjong`,
verziózott séma). Egy szigorú ellenőrző minden következetlen mentést elutasít. Körülbelül másodpercenként, a lap elrejtésekor és a játék
leállításakor menti, de csak az első levett pár után. Az újratöltés az **Üdv újra!** kártyát mutatja szüneteltetett játékkal; a függő
kijelölés nem áll vissza, az óra pedig folytatódik. A befejezett játék soha nem áll vissza; az *Elmentve* jelvény melletti
**Elvetés** törli a mentést. Az elrendezésed és a Szabad lapok kiemelése beállítás megmarad (`mahjong.setup`).

## 🧩 Beágyazás az Arcade-Game-Centerbe

```tsx
import { MahjongGame, MahjongDemo } from '@arcade/mahjong';

<MahjongGame
  embedded                                   // az oldalcím elrejtése; a portál mutatja
  onGameOver={(score, info) => submitScore('mahjong', score, info)}  // 0-nál több pontos játékok és minden Befejezés ({ finished: true }, 0-nál is)
  onRunEnd={(run) => console.log(run.outcome, run.score)}    // minden befejezett játék
  onStatusChange={({ status, score, seconds }) => updateHeader(status, seconds)}
/>
<MahjongDemo active={cardIsVisible} />  // bemutató mód a nyitóoldalon
```

Mindkét komponens a közös `ArcadeGameProps` / `ArcadeDemoProps` szerződést követi (`src/arcade/types.ts`).
Állapotok: `idle` egy látogatás első játéka előtt (Indítás kártya), `running` amíg játszol, `paused` szünet alatt (vagy
visszaállítás után, vagy amíg az oldalon megjelenő megerősítés vagy a Szabályok ablak nyitva van), `gameOver`, ha a tábla üres vagy
a játékot befejezted.

## 🧪 Szkriptek

| Szkript | Cél |
| --- | --- |
| `npm run dev` | Vite fejlesztői szerver |
| `npm run build` | Típusellenőrzés (`tsc -b`) és éles build |
| `npm run preview` | Az éles build kiszolgálása |
| `npm run typecheck` | `tsc -b` |
| `npm run lint` | ESLint |
| `npm test` | Vitest (logikai és komponenstesztek) |
| `npm run check` | lint → typecheck → test → build (ezt futtatja a CI) |

## 🏗️ Felépítés

```
src/
  arcade/                 a mellékelt Zoltan's Arcade készlet — itt ne szerkeszd (lásd a README-jét)
  logic/                  tiszta játékszabályok, React nélkül
    tiles.ts              Face, FULL_SET (144), matches
    layouts.ts            az öt elrendezés félláp-helyekben
    board.ts              Tile, isFree, Occupancy
    deal.ts rng.ts        megoldható leosztások (fordított játék), keverés, megoldó; seedelt véletlenszámok
    play.ts               PlayState: kijelölés, visszavonás, tipp, keverés, movesLeft, cleared
    scoring.ts            mahjongScore, COSTS, MAX_SCORE
    session.ts best.ts    a mentés alakja és szigorú ellenőrzője; elrendezésenkénti rekord
    focus.ts              billentyűs mozgás a szabad lapokon
  components/             Board, TileView (SVG lapkép), faces (alak / felirat / név bőrönként), Setup, DentalToggle
  rules.tsx               a Szabályok ablak részei és a szabad / zárt lap ábrája (a számok a pontozás konstansaiból)
  demo/MahjongDemo.tsx    bemutató mód a nyitóoldalon
  MahjongGame.tsx         a beágyazható játék (ArcadeGameProps)
  i18n.ts                 en / hu / de szövegek
  App.tsx                 önálló oldal: <ArcadeShell><MahjongGame/></ArcadeShell>
  main.tsx                belépési pont; egyszer tölti be a közös arcade.css-t
  index.ts                csomag-belépési pont az Arcade-Game-Center számára
```

## 🤝 Közreműködés

Lásd: [CONTRIBUTING.md](./CONTRIBUTING.md), a [Magatartási kódex](./CODE_OF_CONDUCT.md) és a [SECURITY.md](./SECURITY.md).
A közreműködők listája a [CONTRIBUTORS.md](./CONTRIBUTORS.md)-ben, a változások a [CHANGELOG.md](./CHANGELOG.md)-ben találhatók.

## ⚖️ Licenc

[MIT](./LICENSE) © 2026 Dul Zoltán

---

<p align="center">❤️-tel készítette Dul Zoltán · a <a href="https://github.com/ZoliQua/Arcade-Game-Center">Zoltan's Arcade</a> része</p>
