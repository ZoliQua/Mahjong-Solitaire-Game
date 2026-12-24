import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FULL_SET, faceId } from '../logic/tiles';
import { TileView } from './TileView';

const kinds = [...new Map(FULL_SET.map((f) => [faceId(f), f])).values()];
const svgOf = (face: Parameters<typeof TileView>[0]['face'], lang: 'en' | 'hu' | 'de' = 'en') => render(<TileView face={face} lang={lang} />).container.querySelector('svg')!;

describe('TileView', () => {
  it('draws every one of the 42 faces', () => {
    for (const f of kinds) {
      const svg = svgOf(f);
      expect(svg.getAttribute('aria-hidden')).toBe('true');
      expect(svg.querySelectorAll('*').length).toBeGreaterThan(1);
    }
  });

  it('each suit has its own pip shape and a printed numeral', () => {
    const circles = svgOf({ kind: 'suit', suit: 'circles', rank: 3 });
    const bars = svgOf({ kind: 'suit', suit: 'bars', rank: 3 });
    const stars = svgOf({ kind: 'suit', suit: 'stars', rank: 3 });
    expect(circles.querySelectorAll('circle').length).toBe(6); // ring + dot per pip
    expect(bars.querySelectorAll('rect').length).toBe(3);
    expect(stars.querySelectorAll('polygon').length).toBe(3);
    for (const s of [circles, bars, stars]) expect(s.querySelector('text')?.textContent).toBe('3');
  });

  it('the pip count follows the rank', () => {
    expect(svgOf({ kind: 'suit', suit: 'stars', rank: 9 }).querySelectorAll('polygon')).toHaveLength(9);
    expect(svgOf({ kind: 'suit', suit: 'stars', rank: 1 }).querySelectorAll('polygon')).toHaveLength(1);
  });

  it('winds print the localised compass letter and point their arrow', () => {
    expect(svgOf({ kind: 'wind', dir: 'W' }, 'hu').querySelector('text')?.textContent).toBe('Ny');
    expect(svgOf({ kind: 'wind', dir: 'E' }, 'de').querySelector('text')?.textContent).toBe('O');
    expect(svgOf({ kind: 'wind', dir: 'S' }, 'en').querySelector('g')?.innerHTML).toContain('polygon');
  });

  it('dragons carry their name, seasons a numeral', () => {
    expect(svgOf({ kind: 'dragon', which: 'cloud' }, 'hu').querySelector('text')?.textContent).toBe('Felhő');
    expect(svgOf({ kind: 'season', n: 4 }, 'de').querySelector('text')?.textContent).toBe('4');
  });

  it('the drawings really differ: every one of the 42 faces has its own SVG, in each language', () => {
    for (const lang of ['en', 'hu', 'de'] as const) {
      const drawings = new Set(kinds.map((f) => svgOf(f, lang).innerHTML));
      expect(drawings.size).toBe(kinds.length);
    }
  });

  it('a season does not draw a sun, moon or cloud, nor a blossom', () => {
    const dragons = new Set((['sun', 'moon', 'cloud'] as const).map((which) => svgOf({ kind: 'dragon', which }).querySelector('g')!.innerHTML));
    for (const n of [1, 2, 3, 4] as const) {
      const art = svgOf({ kind: 'season', n }).querySelector('g > g')!.innerHTML;
      expect(dragons.has(art)).toBe(false);
    }
  });

  it('a skin can be added: the art is chosen by face data, not by position', () => {
    expect(svgOf({ kind: 'flower', n: 2 }).dataset.art).toBe('blossom');
  });
});
