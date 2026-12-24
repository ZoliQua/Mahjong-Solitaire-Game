import { describe, expect, it } from 'vitest';
import { LANGS } from '../arcade';
import { FULL_SET, faceId } from '../logic/tiles';
import { faceArt, faceLabel, faceName } from './faces';

const kinds = [...new Map(FULL_SET.map((f) => [faceId(f), f])).values()];

describe('tile faces', () => {
  it('there are 42 different faces on the full set', () => {
    expect(kinds).toHaveLength(42);
  });

  for (const lang of LANGS) {
    it(`(shape, label) is unique for every face in ${lang}: no two differ only by colour`, () => {
      const seen = new Set(kinds.map((f) => `${faceArt(f)}|${faceLabel(f, lang)}`));
      expect(seen.size).toBe(kinds.length);
    });

    it(`every face has a printed label and a spoken name in ${lang}`, () => {
      const names = new Set<string>();
      for (const f of kinds) {
        expect(faceLabel(f, lang).length).toBeGreaterThan(0);
        names.add(faceName(f, lang));
      }
      expect(names.size).toBe(kinds.length);
    });
  }

  it('the three suits have three different pip shapes', () => {
    const arts = ['circles', 'bars', 'stars'].map((suit) => faceArt({ kind: 'suit', suit: suit as 'circles', rank: 1 }));
    expect(new Set(arts).size).toBe(3);
  });

  it('no art key is shared between different match classes', () => {
    const classOf = (f: (typeof kinds)[number]) => (f.kind === 'flower' || f.kind === 'season' ? f.kind : faceId(f));
    const byArt = new Map<string, Set<string>>();
    for (const f of kinds) byArt.set(faceArt(f), (byArt.get(faceArt(f)) ?? new Set()).add(classOf(f)));
    for (const [art, classes] of byArt) expect([art, classes.size]).toEqual([art, 1]);
    // Seasons never reuse a dragon's glyph, nor a flower's.
    const dragon = new Set(kinds.filter((f) => f.kind === 'dragon').map(faceArt));
    const flower = new Set(kinds.filter((f) => f.kind === 'flower').map(faceArt));
    for (const f of kinds.filter((x) => x.kind === 'season')) {
      expect(dragon.has(faceArt(f))).toBe(false);
      expect(flower.has(faceArt(f))).toBe(false);
    }
    expect(new Set(kinds.filter((f) => f.kind === 'season').map(faceArt)).size).toBe(4);
  });

  it('prints the rank numeral on a suit tile', () => {
    expect(faceLabel({ kind: 'suit', suit: 'bars', rank: 7 }, 'en')).toBe('7');
  });

  it('winds print a localised compass letter', () => {
    const w = (dir: 'N' | 'E' | 'S' | 'W') => ({ kind: 'wind' as const, dir });
    expect(['N', 'E', 'S', 'W'].map((d) => faceLabel(w(d as 'N'), 'hu'))).toEqual(['É', 'K', 'D', 'Ny']);
    expect(['N', 'E', 'S', 'W'].map((d) => faceLabel(w(d as 'N'), 'de'))).toEqual(['N', 'O', 'S', 'W']);
    expect(['N', 'E', 'S', 'W'].map((d) => faceLabel(w(d as 'N'), 'en'))).toEqual(['N', 'E', 'S', 'W']);
  });

  it('every printed label is a real word or a numeral or a letter, never an abbreviation', () => {
    for (const lang of LANGS) {
      for (const f of kinds) {
        if (f.kind === 'dragon') expect(faceLabel(f, lang)).toBe(faceName(f, lang));
        if (f.kind === 'season' || f.kind === 'flower') expect(faceLabel(f, lang)).toMatch(/^[1-4]$/);
      }
    }
  });

  it('never prints traditional Chinese tile characters', () => {
    for (const lang of LANGS) for (const f of kinds) expect(/[\u3400-\u9fff]/.test(faceLabel(f, lang) + faceName(f, lang))).toBe(false);
  });
});
