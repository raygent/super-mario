export interface PlatformData {
  id: string;
  x: number;
  y: number;
  z: number;
  w: number; // width X
  h: number; // height Y
  d: number; // depth Z
  color?: string;
}

export interface CoinData {
  id: string;
  x: number;
  y: number;
  z: number;
}

export interface GoombaData {
  id: string;
  x: number;
  y: number;
  z: number;
  patrolMin: number;
  patrolMax: number;
  axis: 'x' | 'z';
}

export interface PipeData {
  id: string;
  x: number;
  y: number;
  z: number;
  height: number;
}

export interface LevelData {
  platforms: PlatformData[];
  coins: CoinData[];
  goombas: GoombaData[];
  pipes: PipeData[];
  playerStart: [number, number, number];
  goalX: number;
  goalZ: number;
}

const GROUND_Y = 0;

export const LEVEL_1: LevelData = {
  playerStart: [0, 1.5, 0],
  goalX: 80,
  goalZ: 0,
  platforms: [
    // Ground section
    { id: 'g1', x: 0, y: GROUND_Y, z: 0, w: 20, h: 0.5, d: 10, color: '#4a7c59' },
    { id: 'g2', x: 28, y: GROUND_Y, z: 0, w: 8, h: 0.5, d: 10, color: '#4a7c59' },
    { id: 'g3', x: 48, y: GROUND_Y, z: 0, w: 12, h: 0.5, d: 10, color: '#4a7c59' },
    { id: 'g4', x: 68, y: GROUND_Y, z: 0, w: 10, h: 0.5, d: 10, color: '#4a7c59' },
    { id: 'g5', x: 88, y: GROUND_Y, z: 0, w: 8, h: 0.5, d: 10, color: '#4a7c59' },

    // Floating platforms
    { id: 'p1', x: 8, y: 3, z: 0, w: 3, h: 0.4, d: 3, color: '#c8a96e' },
    { id: 'p2', x: 14, y: 5, z: 0, w: 3, h: 0.4, d: 3, color: '#c8a96e' },
    { id: 'p3', x: 20, y: 3.5, z: 0, w: 2.5, h: 0.4, d: 3, color: '#c8a96e' },
    { id: 'p4', x: 28, y: 4, z: 2, w: 3, h: 0.4, d: 3, color: '#c8a96e' },
    { id: 'p5', x: 35, y: 6, z: 0, w: 4, h: 0.4, d: 4, color: '#c8a96e' },
    { id: 'p6', x: 42, y: 4, z: -2, w: 3, h: 0.4, d: 3, color: '#c8a96e' },
    { id: 'p7', x: 50, y: 5, z: 0, w: 3, h: 0.4, d: 3, color: '#c8a96e' },
    { id: 'p8', x: 57, y: 7, z: 0, w: 3.5, h: 0.4, d: 3.5, color: '#c8a96e' },
    { id: 'p9', x: 63, y: 5, z: 2, w: 2.5, h: 0.4, d: 3, color: '#c8a96e' },
    { id: 'p10', x: 70, y: 4, z: 0, w: 3, h: 0.4, d: 3, color: '#c8a96e' },
    { id: 'p11', x: 76, y: 6, z: -2, w: 3, h: 0.4, d: 3, color: '#c8a96e' },
    { id: 'p12', x: 82, y: 5, z: 0, w: 3.5, h: 0.4, d: 3.5, color: '#c8a96e' },

    // Staircase
    { id: 's1', x: -5, y: 1, z: -5, w: 2, h: 0.5, d: 2, color: '#a0522d' },
    { id: 's2', x: -5, y: 2, z: -8, w: 2, h: 0.5, d: 2, color: '#a0522d' },
    { id: 's3', x: -5, y: 3, z: -11, w: 2, h: 0.5, d: 2, color: '#a0522d' },

    // Wide platforms
    { id: 'w1', x: 35, y: 2, z: -5, w: 6, h: 0.4, d: 3, color: '#c8a96e' },
    { id: 'w2', x: 55, y: 3, z: 5, w: 5, h: 0.4, d: 3, color: '#c8a96e' },
    { id: 'w3', x: 75, y: 3, z: 4, w: 4, h: 0.4, d: 3, color: '#c8a96e' },
  ],
  coins: [
    // Coins on ground section
    { id: 'c1', x: 3, y: 2, z: 0 },
    { id: 'c2', x: 6, y: 2, z: 0 },
    { id: 'c3', x: -3, y: 2, z: 0 },
    // Coins on floating platforms
    { id: 'c4', x: 8, y: 4.5, z: 0 },
    { id: 'c5', x: 14, y: 6.5, z: 0 },
    { id: 'c6', x: 14, y: 6.5, z: 2 },
    { id: 'c7', x: 20, y: 5, z: 0 },
    { id: 'c8', x: 28, y: 5.5, z: 2 },
    { id: 'c9', x: 35, y: 7.5, z: 0 },
    { id: 'c10', x: 35, y: 7.5, z: 2 },
    { id: 'c11', x: 35, y: 7.5, z: -2 },
    { id: 'c12', x: 42, y: 5.5, z: -2 },
    { id: 'c13', x: 50, y: 6.5, z: 0 },
    { id: 'c14', x: 57, y: 8.5, z: 0 },
    { id: 'c15', x: 57, y: 8.5, z: 2 },
    { id: 'c16', x: 63, y: 6.5, z: 2 },
    { id: 'c17', x: 70, y: 5.5, z: 0 },
    { id: 'c18', x: 76, y: 7.5, z: -2 },
    { id: 'c19', x: 82, y: 6.5, z: 0 },
    { id: 'c20', x: 82, y: 6.5, z: 2 },
    // Staircase coins
    { id: 'c21', x: -5, y: 2.5, z: -5 },
    { id: 'c22', x: -5, y: 3.5, z: -8 },
    { id: 'c23', x: -5, y: 4.5, z: -11 },
    // Wide platform coins
    { id: 'c24', x: 33, y: 3.5, z: -5 },
    { id: 'c25', x: 35, y: 3.5, z: -5 },
    { id: 'c26', x: 37, y: 3.5, z: -5 },
    { id: 'c27', x: 53, y: 4.5, z: 5 },
    { id: 'c28', x: 55, y: 4.5, z: 5 },
    { id: 'c29', x: 57, y: 4.5, z: 5 },
    { id: 'c30', x: 88, y: 2, z: 0 },
  ],
  goombas: [
    { id: 'e1', x: 5, y: 1.5, z: 0, patrolMin: 0, patrolMax: 15, axis: 'x' },
    { id: 'e2', x: 28, y: 1.5, z: 0, patrolMin: 22, patrolMax: 34, axis: 'x' },
    { id: 'e3', x: 35, y: 7.4, z: 0, patrolMin: 32, patrolMax: 38, axis: 'x' },
    { id: 'e4', x: 50, y: 1.5, z: 0, patrolMin: 40, patrolMax: 58, axis: 'x' },
    { id: 'e5', x: 68, y: 1.5, z: 0, patrolMin: 60, patrolMax: 76, axis: 'x' },
    { id: 'e6', x: 82, y: 6.4, z: 0, patrolMin: 79, patrolMax: 85, axis: 'x' },
    { id: 'e7', x: 88, y: 1.5, z: 0, patrolMin: 82, patrolMax: 94, axis: 'x' },
    { id: 'e8', x: 35, y: 3.4, z: -5, patrolMin: -8, patrolMax: -2, axis: 'z' },
  ],
  pipes: [
    { id: 'pipe1', x: 22, y: GROUND_Y, z: 0, height: 4 },
    { id: 'pipe2', x: 44, y: GROUND_Y, z: 0, height: 3 },
    { id: 'pipe3', x: 60, y: GROUND_Y, z: 0, height: 5 },
  ],
};
