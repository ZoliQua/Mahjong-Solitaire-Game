import type { Face } from './tiles';

/** Position in half-tile units: a tile spans x..x+1 and y..y+1 (x, y step by 1; a tile is 2 wide). */
export type Slot = { x: number; y: number; z: number };
export type Tile = { id: number; slot: Slot; face: Face };

/** Free = nothing on top (z+1 within one half-tile) and not blocked on both the left and the right. */
export function isFree(tiles: readonly Tile[], tile: Tile): boolean {
  return slotIsFree(tiles.map((t) => t.slot), tile.slot);
}

/** Same rule on bare slots (`others` may include the slot itself: it never blocks itself). */
export function slotIsFree(others: readonly Slot[], s: Slot): boolean {
  let left = false;
  let right = false;
  for (const o of others) {
    const dy = Math.abs(o.y - s.y);
    if (o.z === s.z + 1 && Math.abs(o.x - s.x) < 2 && dy < 2) return false;
    if (o.z === s.z && dy < 2) {
      if (o.x === s.x - 2) left = true;
      else if (o.x === s.x + 2) right = true;
    }
  }
  return !(left && right);
}
