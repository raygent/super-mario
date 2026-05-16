export interface AABB {
  x: number;
  y: number;
  z: number;
  w: number; // half-width X
  h: number; // half-height Y
  d: number; // half-depth Z
}

export function aabbOverlap(a: AABB, b: AABB): boolean {
  return (
    Math.abs(a.x - b.x) < a.w + b.w &&
    Math.abs(a.y - b.y) < a.h + b.h &&
    Math.abs(a.z - b.z) < a.d + b.d
  );
}

export function aabbOverlapXZ(a: AABB, b: AABB): boolean {
  return (
    Math.abs(a.x - b.x) < a.w + b.w &&
    Math.abs(a.z - b.z) < a.d + b.d
  );
}

// Returns penetration depth on each axis (positive means overlap)
export function getPenetration(a: AABB, b: AABB) {
  return {
    x: (a.w + b.w) - Math.abs(a.x - b.x),
    y: (a.h + b.h) - Math.abs(a.y - b.y),
    z: (a.d + b.d) - Math.abs(a.z - b.z),
  };
}

export function distanceXZ(ax: number, az: number, bx: number, bz: number): number {
  return Math.sqrt((ax - bx) ** 2 + (az - bz) ** 2);
}

export function distance3D(
  ax: number, ay: number, az: number,
  bx: number, by: number, bz: number
): number {
  return Math.sqrt((ax - bx) ** 2 + (ay - by) ** 2 + (az - bz) ** 2);
}
