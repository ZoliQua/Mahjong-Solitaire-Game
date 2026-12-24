import type { ReactNode } from 'react';
import type { Lang } from '../arcade';
import type { Face, Rank, Suit } from '../logic/tiles';
import { faceLabel, faceShape } from './faces';

/**
 * The art of one tile face, an SVG drawn on a 30 x 39 grid. Everything is our own: round, bar and star pips for
 * the suits, a compass for the winds, sun / moon / cloud for the dragons, a flower and four season glyphs. The
 * glyph and the printed label tell faces apart; the tint only adds to that (see `faces.ts`).
 */

const INK = '#2b2a28';
const TINT: Record<Suit, string> = { circles: '#1d5fa8', bars: '#237a3b', stars: '#b5342a' };
const ACCENT = { wind: '#2b2a28', sun: '#c2570c', moon: '#4a3f9e', cloud: '#18758a', flower: '#a82d6a', season: '#7a5410' };

/** Pip cells (0..8 on a 3 x 3 grid) used for each rank. */
const PIPS: Record<Rank, number[]> = {
  1: [4],
  2: [1, 7],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
  7: [0, 2, 3, 4, 5, 6, 8],
  8: [0, 1, 2, 3, 5, 6, 7, 8],
  9: [0, 1, 2, 3, 4, 5, 6, 7, 8],
};
const PIP_X = [8, 15, 22];
const PIP_Y = [21.5, 28, 34.5];

const star = (cx: number, cy: number, outer: number, inner: number): string =>
  Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const r = i % 2 === 0 ? outer : inner;
    return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
  }).join(' ');

function Pip({ suit, cx, cy }: { suit: Suit; cx: number; cy: number }): ReactNode {
  const c = TINT[suit];
  if (suit === 'circles') {
    return (
      <g>
        <circle cx={cx} cy={cy} r={2.5} fill="none" stroke={c} strokeWidth={1.3} />
        <circle cx={cx} cy={cy} r={0.9} fill={c} />
      </g>
    );
  }
  if (suit === 'bars') {
    return (
      <g>
        <rect x={cx - 1.35} y={cy - 3.1} width={2.7} height={6.2} rx={1.1} fill={c} />
        <line x1={cx - 1.35} x2={cx + 1.35} y1={cy} y2={cy} stroke="#fbf6e6" strokeWidth={0.7} />
      </g>
    );
  }
  return <polygon points={star(cx, cy, 3.3, 1.4)} fill={c} />;
}

const text = (props: { x: number; y: number; size: number; fill: string; children: ReactNode }) => (
  <text x={props.x} y={props.y} fontSize={props.size} fill={props.fill} textAnchor="middle" fontWeight={700} fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif">
    {props.children}
  </text>
);

const WIND_ANGLE = { N: 0, E: 90, S: 180, W: 270 } as const;

function Glyph({ face }: { face: Face }): ReactNode {
  switch (face.kind) {
    case 'wind': {
      const c = ACCENT.wind;
      return (
        <g transform={`translate(15 29) rotate(${WIND_ANGLE[face.dir]})`}>
          <circle r={5.6} fill="none" stroke={c} strokeWidth={1} />
          <polygon points="0,-4 2.4,2.6 0,1.2 -2.4,2.6" fill={c} />
        </g>
      );
    }
    case 'dragon': {
      if (face.which === 'sun') {
        const c = ACCENT.sun;
        return (
          <g transform="translate(15 14)">
            <circle r={3.6} fill={c} />
            {Array.from({ length: 8 }, (_, i) => (
              <line key={i} x1={0} y1={-5.6} x2={0} y2={-8} stroke={c} strokeWidth={1.5} strokeLinecap="round" transform={`rotate(${i * 45})`} />
            ))}
          </g>
        );
      }
      if (face.which === 'moon') {
        return <path d="M18.2 6.4 A8 8 0 1 0 22.4 18.4 A6.4 6.4 0 0 1 18.2 6.4 Z" fill={ACCENT.moon} />;
      }
      return (
        <g fill={ACCENT.cloud}>
          <circle cx={10.5} cy={15.5} r={3.8} />
          <circle cx={15.5} cy={12} r={5} />
          <circle cx={20.5} cy={15.5} r={3.8} />
          <rect x={10.5} y={15} width={10} height={4.3} />
        </g>
      );
    }
    case 'flower': {
      const c = ACCENT.flower;
      return (
        <g transform="translate(15 13)">
          {Array.from({ length: 5 }, (_, i) => (
            <ellipse key={i} cx={0} cy={-4.3} rx={2.7} ry={4} fill={c} transform={`rotate(${i * 72})`} />
          ))}
          <circle r={2.1} fill="#fbf6e6" stroke={c} strokeWidth={0.8} />
        </g>
      );
    }
    case 'season': {
      const c = ACCENT.season;
      if (face.n === 1) {
        // Spring: a sprout.
        return (
          <g stroke={c} fill={c} strokeLinecap="round">
            <line x1={15} y1={22} x2={15} y2={12} strokeWidth={1.4} />
            <ellipse cx={10.8} cy={11.5} rx={4.4} ry={2.2} transform="rotate(-30 10.8 11.5)" stroke="none" />
            <ellipse cx={19.2} cy={9.5} rx={4.4} ry={2.2} transform="rotate(30 19.2 9.5)" stroke="none" />
          </g>
        );
      }
      if (face.n === 2) {
        // Summer: a half sun over the horizon.
        return (
          <g stroke={c} fill={c} strokeLinecap="round">
            <path d="M8.5 19.5 A6.5 6.5 0 0 1 21.5 19.5 Z" stroke="none" />
            <line x1={5} y1={21.5} x2={25} y2={21.5} strokeWidth={1.4} />
            {[-60, -30, 0, 30, 60].map((a) => (
              <line key={a} x1={0} y1={-9} x2={0} y2={-11.6} strokeWidth={1.3} transform={`translate(15 19.5) rotate(${a})`} />
            ))}
          </g>
        );
      }
      if (face.n === 3) {
        // Autumn: a leaf with a vein.
        return (
          <g>
            <path d="M15 5.5 C22.5 9.5 22.5 17.5 15 21 C7.5 17.5 7.5 9.5 15 5.5 Z" fill={c} />
            <line x1={15} y1={8} x2={15} y2={23} stroke="#fbf6e6" strokeWidth={0.9} />
            <line x1={15} y1={21} x2={15} y2={24} stroke={c} strokeWidth={1.4} strokeLinecap="round" />
          </g>
        );
      }
      // Winter: a snowflake.
      return (
        <g stroke={c} strokeWidth={1.3} strokeLinecap="round" transform="translate(15 14)">
          {[0, 60, 120].map((a) => (
            <g key={a} transform={`rotate(${a})`}>
              <line x1={0} y1={-8} x2={0} y2={8} />
              <line x1={-2} y1={-5.5} x2={0} y2={-3.5} />
              <line x1={2} y1={-5.5} x2={0} y2={-3.5} />
              <line x1={-2} y1={5.5} x2={0} y2={3.5} />
              <line x1={2} y1={5.5} x2={0} y2={3.5} />
            </g>
          ))}
        </g>
      );
    }
    default:
      return null;
  }
}

export type TileViewProps = { face: Face; lang: Lang; className?: string };

/** The face of one tile; the tile body (edge, outline, state) is drawn by the board. */
export function TileView({ face, lang, className }: TileViewProps) {
  const label = faceLabel(face, lang);
  let body: ReactNode;
  if (face.kind === 'suit') {
    const colour = TINT[face.suit];
    body = (
      <>
        {text({ x: 15, y: 15, size: 14, fill: colour, children: label })}
        {PIPS[face.rank].map((cell) => (
          <Pip key={cell} suit={face.suit} cx={PIP_X[cell % 3]!} cy={PIP_Y[Math.floor(cell / 3)]!} />
        ))}
      </>
    );
  } else if (face.kind === 'wind') {
    body = (
      <>
        {text({ x: 15, y: 16.5, size: label.length > 1 ? 12.5 : 15.5, fill: ACCENT.wind, children: label })}
        <Glyph face={face} />
      </>
    );
  } else {
    const accent = face.kind === 'dragon' ? ACCENT[face.which] : face.kind === 'flower' ? ACCENT.flower : ACCENT.season;
    body = (
      <>
        <Glyph face={face} />
        {text({ x: 15, y: 35, size: face.kind === 'flower' ? 11 : 7.6, fill: accent, children: label })}
      </>
    );
  }
  return (
    <svg className={className} viewBox="0 0 30 39" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false" data-shape={faceShape(face)}>
      <g color={INK}>{body}</g>
    </svg>
  );
}
