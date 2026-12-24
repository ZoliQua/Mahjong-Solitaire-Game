import type { Lang } from '../arcade';
import type { Dragon, Face, Wind } from '../logic/tiles';

/**
 * What a tile face shows, as plain data: the glyph (`faceShape`), the short printed label (`faceLabel`) and the
 * spoken name (`faceName`). No two faces share a (shape, label) pair, so a face never depends on colour alone;
 * tint is added on top by the tile view. A different face set (a skin) only has to supply these three functions.
 */

type Text3 = Record<Lang, string>;

const SUIT_NAME: Record<'circles' | 'bars' | 'stars', Text3> = {
  circles: { en: 'Circles', hu: 'Körök', de: 'Kreise' },
  bars: { en: 'Bars', hu: 'Pálcák', de: 'Stäbe' },
  stars: { en: 'Stars', hu: 'Csillagok', de: 'Sterne' },
};

/** The compass letter printed on a wind tile. */
const WIND_LETTER: Record<Wind, Text3> = {
  N: { en: 'N', hu: 'É', de: 'N' },
  E: { en: 'E', hu: 'K', de: 'O' },
  S: { en: 'S', hu: 'D', de: 'S' },
  W: { en: 'W', hu: 'Ny', de: 'W' },
};

const WIND_NAME: Record<Wind, Text3> = {
  N: { en: 'North wind', hu: 'Északi szél', de: 'Nordwind' },
  E: { en: 'East wind', hu: 'Keleti szél', de: 'Ostwind' },
  S: { en: 'South wind', hu: 'Déli szél', de: 'Südwind' },
  W: { en: 'West wind', hu: 'Nyugati szél', de: 'Westwind' },
};

const DRAGON_NAME: Record<Dragon, Text3> = {
  sun: { en: 'Sun', hu: 'Nap', de: 'Sonne' },
  moon: { en: 'Moon', hu: 'Hold', de: 'Mond' },
  cloud: { en: 'Cloud', hu: 'Felhő', de: 'Wolke' },
};

const SEASON_NAME: Text3[] = [
  { en: 'Spring', hu: 'Tavasz', de: 'Frühling' },
  { en: 'Summer', hu: 'Nyár', de: 'Sommer' },
  { en: 'Autumn', hu: 'Ősz', de: 'Herbst' },
  { en: 'Winter', hu: 'Tél', de: 'Winter' },
];

const SEASON_SHORT: Text3[] = [
  { en: 'Spr', hu: 'Tav', de: 'Frü' },
  { en: 'Sum', hu: 'Nyá', de: 'Som' },
  { en: 'Aut', hu: 'Ősz', de: 'Her' },
  { en: 'Win', hu: 'Tél', de: 'Win' },
];

const FLOWER_NAME: Text3 = { en: 'Flower', hu: 'Virág', de: 'Blume' };

/** Which glyph a face is drawn with. Suits share one glyph per suit; the numeral tells the ranks apart. */
export function faceShape(face: Face): string {
  switch (face.kind) {
    case 'suit':
      return face.suit;
    case 'wind':
      return `wind-${face.dir}`;
    case 'dragon':
      return `dragon-${face.which}`;
    case 'flower':
      return `flower-${face.n}`;
    case 'season':
      return `season-${face.n}`;
  }
}

/** The short text printed on the tile: a numeral, a compass letter or a small word. */
export function faceLabel(face: Face, lang: Lang): string {
  switch (face.kind) {
    case 'suit':
      return String(face.rank);
    case 'wind':
      return WIND_LETTER[face.dir][lang];
    case 'dragon':
      return DRAGON_NAME[face.which][lang];
    case 'flower':
      return String(face.n);
    case 'season':
      return SEASON_SHORT[face.n - 1]![lang];
  }
}

/** The face spoken out for screen readers. */
export function faceName(face: Face, lang: Lang): string {
  switch (face.kind) {
    case 'suit':
      return `${SUIT_NAME[face.suit][lang]} ${face.rank}`;
    case 'wind':
      return WIND_NAME[face.dir][lang];
    case 'dragon':
      return DRAGON_NAME[face.which][lang];
    case 'flower':
      return `${FLOWER_NAME[lang]} ${face.n}`;
    case 'season':
      return SEASON_NAME[face.n - 1]![lang];
  }
}
