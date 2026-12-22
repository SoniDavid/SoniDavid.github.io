// Draws every sprite and the hero skyline from code. Original artwork; nothing is ripped from a game.
// Run: node scripts/make-art.mjs
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
mkdirSync('public/art', { recursive: true });

const C = {
  K: '#0d0b2b', W: '#f7f6ff', L: '#c9cdea', G: '#8b90bd', D: '#4a4d80', N: '#2a2b57',
  B: '#2f55d4', b: '#1b2f8f', C: '#5fd4f5', c: '#2a93cf', Y: '#ffd84a', y: '#d9962b',
  O: '#ff8a3c', o: '#c9541f', R: '#e8434f', r: '#9c2140', E: '#4fd67a', e: '#1f8a55',
  T: '#dcae74', t: '#a87644', q: '#6e4728', P: '#ffc9a3',
};
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

class Grid {
  constructor(w = 32, h = 32) { this.w = w; this.h = h; this.d = Array.from({ length: h }, () => Array(w).fill(null)); }
  p(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y][x] = c; return this; }
  r(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.p(x + i, y + j, c); return this; }
  l(x0, y0, x1, y1, c, t = 1) {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1;
    for (let i = 0; i <= n; i++) this.r(Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), t, t, c);
    return this;
  }
  o(cx, cy, r, c, ry = r) {
    for (let y = -Math.ceil(ry); y <= ry; y++) for (let x = -Math.ceil(r); x <= r; x++)
      if ((x * x) / (r * r) + (y * y) / (ry * ry) <= 1.02) this.p(cx + x, cy + y, c);
    return this;
  }
  outline(c = 'K') {
    const add = [];
    for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++)
      if (!this.d[y][x] && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => this.d[y + b]?.[x + a])) add.push([x, y]);
    add.forEach(([x, y]) => this.p(x, y, c));
    return this;
  }
  async save(name) {
    const buf = Buffer.alloc(this.w * this.h * 4);
    this.d.forEach((row, y) => row.forEach((k, x) => { if (k) { const [r, g, b] = rgb(C[k] ?? k); buf.set([r, g, b, 255], (y * this.w + x) * 4); } }));
    await sharp(buf, { raw: { width: this.w, height: this.h, channels: 4 } }).png({ palette: true }).toFile(`public/art/${name}.png`);
  }
}

const S = {};

// F450 quadrotor above its ArUco marker
S.fxteso = () => {
  const g = new Grid();
  g.r(2, 6, 10, 1, 'L').r(20, 6, 10, 1, 'L').r(4, 6, 5, 1, 'W').r(23, 6, 5, 1, 'W');
  g.r(6, 7, 2, 3, 'G').r(24, 7, 2, 3, 'G').r(5, 9, 4, 2, 'D').r(23, 9, 4, 2, 'D');
  g.r(8, 10, 5, 2, 'R').r(19, 10, 5, 2, 'R').r(8, 11, 5, 1, 'r').r(19, 11, 5, 1, 'r');
  g.r(12, 8, 8, 5, 'N').r(12, 8, 8, 1, 'D').r(13, 6, 6, 2, 'B').r(13, 6, 6, 1, 'C');
  g.r(14, 10, 2, 1, 'E').r(17, 10, 1, 1, 'Y');
  g.r(14, 13, 4, 2, 'G').r(15, 14, 2, 1, 'C');
  g.l(11, 13, 9, 17, 'L').l(20, 13, 22, 17, 'L');
  g.outline();
  for (const [x, y] of [[13, 18], [18, 18], [12, 20], [19, 20], [11, 22], [20, 22]]) g.p(x, y, 'C');
  g.r(9, 24, 14, 6, 'W').r(10, 25, 12, 4, 'K').r(12, 25, 2, 2, 'W').r(17, 25, 2, 1, 'W').r(15, 27, 3, 1, 'W').r(11, 28, 2, 1, 'W').r(19, 27, 2, 2, 'W');
  return g;
};

// VantTec catamaran USV
S.vanttec = () => {
  const g = new Grid();
  g.r(9, 5, 5, 3, 'D').r(9, 6, 5, 1, 'C').r(11, 8, 1, 7, 'L');
  g.r(13, 10, 13, 6, 'B').r(13, 10, 13, 1, 'L').r(13, 15, 13, 1, 'b');
  g.r(18, 11, 2, 4, 'e').r(20, 11, 2, 4, 'W').r(22, 11, 2, 4, 'R').p(20, 13, 't').p(21, 12, 'q');
  g.r(4, 17, 25, 2, 'W').r(3, 19, 26, 2, 'W').r(5, 21, 23, 2, 'L').r(7, 23, 19, 1, 'G').r(9, 19, 13, 2, 'B').r(11, 19, 6, 1, 'C');
  g.r(26, 14, 2, 3, 'D').outline();
  for (let x = 0; x < 32; x++) {
    const w = Math.round(Math.sin(x / 2.1) * 1.1);
    for (let y = 25 + w; y < 31; y++) g.p(x, y, y === 25 + w ? 'W' : y < 28 + w ? 'C' : 'c');
  }
  return g;
};

// Quadruped climbing a stair
S.go2 = () => {
  const g = new Grid();
  g.r(7, 10, 16, 5, 'L').r(7, 10, 16, 1, 'W').r(8, 14, 14, 1, 'G').r(11, 11, 6, 2, 'W');
  g.r(23, 8, 5, 5, 'L').r(23, 8, 5, 1, 'W').r(26, 10, 3, 3, 'N').p(27, 11, 'C');
  g.o(9, 14, 2, 'G').o(21, 14, 2, 'G');
  g.l(8, 16, 5, 20, 'G', 2).l(5, 21, 8, 26, 'L', 2).l(12, 15, 10, 20, 'D', 2).l(10, 20, 13, 26, 'G', 2);
  g.l(20, 16, 18, 19, 'D', 2).l(18, 19, 20, 22, 'G', 2).l(22, 16, 26, 17, 'G', 2).l(26, 17, 25, 18, 'L', 2);
  g.outline();
  g.r(0, 28, 32, 4, 'q').r(0, 28, 17, 1, 'T').r(17, 24, 15, 8, 't').r(17, 24, 15, 1, 'T').r(24, 20, 8, 12, 'q').r(24, 20, 8, 1, 'T').r(24, 21, 8, 3, 't');
  return g;
};

// Puzzlebot: two big orange wheels, acrylic deck, camera
S.puzzlebot = () => {
  const g = new Grid();
  g.r(20, 3, 2, 14, 'D').r(20, 3, 1, 14, 'G');
  g.r(9, 14, 19, 3, 'N').r(9, 14, 19, 1, 'C').r(11, 10, 8, 4, 'D').r(11, 10, 8, 1, 'G').r(12, 11, 1, 3, 'G').r(14, 11, 1, 3, 'G').r(16, 11, 1, 3, 'G');
  g.r(22, 12, 5, 2, 'e').p(23, 12, 'E').p(25, 12, 'Y').r(9, 19, 18, 2, 'c').r(26, 7, 4, 4, 'D').r(29, 8, 1, 2, 'C').r(27, 11, 1, 3, 'G');
  g.o(26, 24, 2, 'E').r(25, 21, 3, 2, 'e');
  g.o(11, 20, 8, 'O').o(11, 20, 6, 'N');
  for (let a = 0; a < 6; a++) { const t = (a * Math.PI) / 3; g.l(11, 20, 11 + Math.cos(t) * 6, 20 + Math.sin(t) * 6, 'O'); }
  g.o(11, 20, 2, 'o').p(11, 20, 'W').outline();
  g.r(0, 29, 32, 1, 'T').r(0, 30, 32, 2, 'K');
  return g;
};

// Laser-cut tractor with yellow wheels
S.truck = () => {
  const g = new Grid();
  g.r(4, 4, 11, 2, 't').r(5, 6, 10, 14, 'T').r(5, 6, 2, 14, 't').r(8, 8, 6, 6, 'N').r(9, 9, 4, 3, 'Y').r(10, 10, 2, 2, 'N');
  g.r(15, 13, 14, 8, 'T').r(15, 13, 14, 1, 'P').r(5, 20, 24, 3, 't').r(17, 16, 9, 1, 'q').r(17, 18, 6, 1, 'q');
  g.r(17, 9, 7, 3, 'e').r(18, 10, 2, 1, 'E').r(21, 10, 2, 1, 'Y').l(25, 12, 27, 9, 'R').l(24, 12, 22, 7, 'C');
  g.r(28, 15, 1, 2, 'Y').outline();
  for (const x of [10, 23]) { g.o(x, 24, 5, 'K').o(x, 24, 3, 'Y'); g.l(x - 3, 24, x + 3, 24, 'y').l(x, 21, x, 27, 'y').p(x, 24, 'K'); }
  g.r(0, 30, 32, 1, 'G').r(0, 31, 32, 1, 'D');
  return g;
};

// Six-axis arm tracing a figure eight
S.xarm = () => {
  const g = new Grid();
  g.r(4, 26, 12, 3, 'D').r(4, 26, 12, 1, 'G').r(7, 21, 6, 5, 'L').r(7, 21, 2, 5, 'W');
  g.l(8, 19, 9, 9, 'W', 4).l(11, 19, 12, 9, 'L', 1).o(10, 20, 3, 'G').o(10, 20, 1, 'C');
  g.l(11, 7, 21, 8, 'W', 4).l(12, 10, 22, 11, 'L', 1).o(11, 8, 3, 'G').o(11, 8, 1, 'C');
  g.o(23, 10, 3, 'G').o(23, 10, 1, 'C').r(22, 13, 3, 3, 'W').r(24, 13, 1, 3, 'L').r(21, 16, 5, 1, 'D').r(21, 17, 1, 2, 'D').r(25, 17, 1, 2, 'D');
  g.outline();
  for (let i = 0; i < 60; i++) { const t = (i / 60) * Math.PI * 2; g.p(23.5 + Math.sin(t) * 7, 24 + Math.sin(2 * t) * 3, i % 6 < 4 ? 'Y' : 'O'); }
  return g;
};

// Three ceiling cameras merging into one floor image
S.stitching = () => {
  const g = new Grid();
  [5, 16, 26].forEach((x) => { g.r(x - 3, 2, 7, 2, 'G').r(x - 3, 2, 7, 1, 'W').o(x, 6, 3, 'L').o(x, 6, 2, 'N').p(x - 1, 5, 'C').p(x, 6, 'c'); });
  g.outline();
  [[5, 6], [16, 16], [26, 26]].forEach(([x, m]) => { for (let i = 0; i < 7; i++) { if (i % 2 === 0) { g.p(x - 1 - i * 0.6, 11 + i, 'C').p(x + 1 + i * 0.6, 11 + i, 'C'); } } });
  g.r(1, 19, 30, 11, 'K').r(2, 20, 28, 9, 'L').r(2, 20, 10, 9, 'W').r(20, 20, 10, 9, 'G');
  g.r(5, 22, 22, 1, 'B').r(5, 27, 22, 1, 'B').r(5, 22, 1, 6, 'B').r(26, 22, 1, 6, 'B').r(14, 23, 4, 4, 'K').r(14, 23, 2, 2, 'W').r(16, 25, 2, 2, 'W').r(23, 24, 2, 2, 'R');
  return g;
};

// Raccoon, after the SEIRS plush
S.seirs = () => {
  const g = new Grid();
  g.o(7, 7, 4, 'D').o(24, 7, 4, 'D').o(7, 8, 2, 'P').o(24, 8, 2, 'P');
  g.o(15.5, 16, 12, 'L', 10).r(13, 6, 6, 7, 'G').r(15, 6, 2, 8, 'D');
  g.o(9, 16, 5, 'N', 4).o(22, 16, 5, 'N', 4).r(4, 18, 4, 2, 'N').r(24, 18, 4, 2, 'N');
  g.r(6, 11, 6, 1, 'W').r(20, 11, 6, 1, 'W').o(10, 16, 2, 'W').o(21, 16, 2, 'W').r(10, 15, 2, 3, 'K').r(20, 15, 2, 3, 'K').p(10, 15, 'W').p(20, 15, 'W');
  g.o(15.5, 21, 5, 'W', 4).r(14, 18, 4, 2, 'K').r(15, 20, 2, 2, 'K').r(13, 22, 2, 1, 'K').r(17, 22, 2, 1, 'K');
  g.r(9, 27, 14, 4, 'N').r(14, 27, 4, 2, 'B').r(11, 29, 3, 1, 'C').outline();
  return g;
};

// Turtle at the rink
S.roscon = () => {
  const g = new Grid();
  g.o(13, 16, 9, 'e', 7).o(13, 15, 7, 'E', 5).r(12, 10, 2, 11, 'e').r(6, 15, 14, 1, 'e').r(4, 21, 19, 2, 'Y');
  g.o(25, 14, 4, 'E', 4).r(23, 9, 6, 2, 'R').r(24, 8, 4, 1, 'R').r(23, 11, 7, 1, 'W').r(26, 13, 2, 2, 'W').p(27, 14, 'K').r(26, 16, 3, 1, 'e');
  g.r(6, 23, 4, 4, 'E').r(17, 23, 4, 4, 'E').r(5, 27, 6, 1, 'W').r(16, 27, 6, 1, 'W');
  g.outline();
  g.r(0, 29, 32, 1, 'W').r(0, 30, 32, 2, 'C').r(24, 27, 5, 2, 'K').l(30, 16, 25, 25, 'T', 1).r(21, 25, 5, 2, 't');
  return g;
};

// ---------- Hero-only robots ----------
// Automated pallet stacker in the style of the Linde 1173 series (no logo): mast, loaded forks, LiDAR and beacon
S['stacker-solo'] = () => {
  const g = new Grid(32, 31);
  g.r(13, 3, 3, 25, 'G').r(13, 3, 1, 25, 'L').r(15, 3, 1, 25, 'D');
  g.r(2, 13, 11, 2, 'L').r(2, 15, 11, 12, 'R').r(2, 15, 2, 12, 'r').r(2, 25, 11, 2, 'N').r(7, 17, 4, 3, 'N').r(8, 18, 2, 1, 'C');
  g.r(4, 10, 4, 3, 'N').r(5, 11, 2, 1, 'C').r(10, 10, 2, 3, 'Y').p(10, 10, 'W');
  g.r(16, 8, 2, 16, 'D').r(16, 21, 15, 1, 'G');
  g.r(18, 8, 12, 11, 'T').r(18, 8, 12, 1, 'P').r(18, 13, 12, 1, 't').r(23, 8, 2, 5, 'y').r(23, 14, 2, 5, 'y');
  g.r(17, 19, 14, 1, 't').r(17, 20, 2, 3, 'q').r(23, 20, 2, 3, 'q').r(29, 20, 2, 3, 'q').r(17, 23, 14, 1, 't');
  g.r(14, 26, 17, 2, 'D').r(14, 26, 17, 1, 'G');
  g.outline();
  g.o(7, 27, 2.6, 'K').o(7, 27, 1.2, 'G').o(28, 28, 1.5, 'K').p(28, 28, 'G');
  return g;
};

// Holybro X500-style quadrotor: carbon X frame, GPS mast, tall landing gear
S['x500-solo'] = () => {
  const g = new Grid(32, 20);
  g.r(0, 4, 11, 1, 'L').r(21, 4, 11, 1, 'L').r(3, 4, 5, 1, 'W').r(24, 4, 5, 1, 'W');
  g.r(4, 5, 3, 2, 'G').r(25, 5, 3, 2, 'G').r(3, 7, 26, 1, 'D');
  g.r(11, 6, 10, 4, 'N').r(11, 6, 10, 1, 'D').r(15, 2, 1, 4, 'G').r(13, 0, 5, 2, 'L').r(13, 0, 5, 1, 'W');
  g.r(12, 10, 8, 2, 'B').r(12, 10, 8, 1, 'C').p(4, 7, 'E').p(27, 7, 'R');
  g.l(13, 12, 10, 17, 'D').l(18, 12, 21, 17, 'D').r(7, 18, 7, 1, 'G').r(18, 18, 7, 1, 'G');
  return g.outline();
};

// Fully actuated hexacopter: rotors tilted in alternating directions
S['hexa-solo'] = () => {
  const g = new Grid(32, 20);
  g.r(3, 9, 26, 1, 'G');
  [3, 10, 21, 28].forEach((m, i) => {
    const up = i % 2 ? [5, 3] : [3, 5];
    g.r(m - 1, 7, 3, 2, 'D').r(m, 5, 1, 2, 'G').l(m - 3, up[0], m + 3, up[1], 'L');
  });
  g.r(12, 7, 8, 5, 'B').r(12, 7, 8, 1, 'C').r(14, 12, 4, 2, 'N').p(15, 13, 'C').p(13, 9, 'E').p(18, 9, 'Y');
  g.l(13, 14, 11, 17, 'D').l(18, 14, 20, 17, 'D').r(9, 18, 4, 1, 'G').r(19, 18, 4, 1, 'G');
  return g.outline();
};

// The VantTec catamaran without its sea, for the pool
S['vanttec-solo'] = () => {
  const g = new Grid(32, 25);
  g.r(9, 5, 5, 3, 'D').r(9, 6, 5, 1, 'C').r(11, 8, 1, 7, 'L');
  g.r(13, 10, 13, 6, 'B').r(13, 10, 13, 1, 'L').r(13, 15, 13, 1, 'b');
  g.r(18, 11, 2, 4, 'e').r(20, 11, 2, 4, 'W').r(22, 11, 2, 4, 'R').p(20, 13, 't').p(21, 12, 'q');
  g.r(4, 17, 25, 2, 'W').r(3, 19, 26, 2, 'W').r(5, 21, 23, 2, 'L').r(7, 23, 19, 1, 'G').r(9, 19, 13, 2, 'B').r(11, 19, 6, 1, 'C');
  return g.r(26, 14, 2, 3, 'D').outline();
};

// Test pool: tiled walls, water and a lane rope
S.pool = () => {
  const g = new Grid(72, 14);
  for (let x = 3; x < 69; x++) {
    const s = Math.round(Math.sin(x / 2.4) * 0.6);
    for (let y = 4 + s; y < 12; y++) g.p(x, y, y === 4 + s ? 'W' : y < 8 ? 'C' : 'c');
  }
  for (let x = 4; x < 68; x++) g.p(x, 4, x % 4 < 2 ? 'R' : 'W');
  const tile = (x, y, w, h) => { g.r(x, y, w, h, 'L'); for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (i % 3 === 0 || j % 3 === 0) g.p(i, j, 'G'); };
  tile(1, 2, 2, 11); tile(69, 2, 2, 11); tile(1, 12, 70, 1);
  g.r(0, 1, 4, 1, 'W').r(68, 1, 4, 1, 'W');
  g.r(0, 2, 1, 12, 'K').r(71, 2, 1, 12, 'K').r(0, 13, 72, 1, 'K').r(0, 0, 4, 1, 'K').r(68, 0, 4, 1, 'K');
  return g;
};

// Item icons for the favourites menu
S['icon-games'] = () => {
  const g = new Grid(16, 16);
  g.r(2, 1, 12, 13, 'G').r(2, 1, 12, 1, 'L').r(3, 2, 10, 1, 'D').r(4, 4, 8, 6, 'B').r(5, 5, 6, 1, 'C').r(5, 7, 4, 1, 'W');
  g.r(3, 11, 10, 1, 'D').r(4, 14, 8, 1, 'Y');
  return g.outline();
};
S['icon-books'] = () => {
  const g = new Grid(16, 16);
  g.r(3, 2, 10, 12, 'r').r(3, 2, 2, 12, 'R').r(13, 3, 1, 11, 'W').r(7, 5, 4, 1, 'Y').r(7, 7, 4, 1, 'Y').r(6, 11, 6, 1, 'o');
  return g.outline();
};
S['icon-music'] = () => {
  const g = new Grid(16, 16);
  g.l(13, 1, 8, 7, 'q', 2).r(12, 0, 3, 2, 'N');
  g.o(5, 11, 4, 'O').o(8, 8, 2.6, 'O').l(3, 13, 13, 1, 'P').r(6, 9, 2, 2, 'K').r(2, 12, 3, 2, 'q');
  return g.outline();
};

// Save-point crystal
S.crystal = () => {
  const g = new Grid(24, 32);
  for (let y = 0; y < 26; y++) {
    const w = y < 9 ? y : y < 17 ? 9 : 26 - y;
    for (let x = -w; x <= w; x++) g.p(12 + x, 2 + y, x < -w / 2.2 ? 'W' : x < 0 ? 'C' : x < w / 1.8 ? 'c' : 'B');
  }
  return g.outline();
};
// Yellow menu cursor
S.cursor = () => { const g = new Grid(10, 12); for (let y = 0; y < 10; y++) g.r(1, 1 + y, (y < 5 ? y : 9 - y) + 2, 1, y < 5 ? 'Y' : 'y'); return g.outline(); };

for (const [n, f] of Object.entries(S)) await f().save(n);

// Hero versions: the same robots without their scenery, plus a square favicon
const cut = async (n, top, h) => sharp(`public/art/${n}.png`).extract({ left: 0, top, width: 32, height: h }).png({ palette: true }).toFile(`public/art/${n}-solo.png`);
await cut('fxteso', 0, 18);
await cut('puzzlebot', 0, 29);
await cut('truck', 0, 30);
const walker = S.go2(); // blank the stair, keep the robot, then flatten the raised foreleg
for (let y = 17; y < 32; y++) for (let x = 0; x < 32; x++) if (y >= 28 || x >= 22 || (x >= 17 && y >= 24)) walker.d[y][x] = null;
walker.l(22, 16, 21, 20, 'G', 2).l(21, 21, 24, 26, 'L', 2).l(18, 19, 21, 26, 'G', 2);
for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) if (walker.d[y][x] === 'K') walker.d[y][x] = null;
walker.outline(); await walker.save('go2-solo');
await sharp('public/art/go2-solo.png').extract({ left: 0, top: 0, width: 32, height: 29 }).toBuffer().then((b) => sharp(b).toFile('public/art/go2-solo.png'));
await sharp('public/art/crystal.png').extend({ left: 4, right: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } }).resize(64, 64, { kernel: 'nearest' }).png().toFile('public/art/crystal-icon.png');

// ---------- Hero skyline: Cerro de la Silla at night ----------
const W = 640, H = 270, bay = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
let seed = 46; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const sky = ['#100e35', '#171345', '#211a5a', '#32226e', '#4b2b80', '#6d3789', '#97488a', '#c66085'].map(rgb);
const px = Buffer.alloc(W * H * 3);
const set = (x, y, c) => { if (x >= 0 && y >= 0 && x < W && y < H) px.set(c, (Math.floor(y) * W + Math.floor(x)) * 3); };
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const v = Math.min(1, (y / 205) ** 1.35) * (sky.length - 1); const i = Math.floor(v);
  set(x, y, (v - i) * 16 > bay[y % 4][x % 4] ? sky[Math.min(i + 1, sky.length - 1)] : sky[i]);
}
for (let i = 0; i < 150; i++) { const x = rnd() * W, y = rnd() * 120, b = rnd(); set(x, y, rgb(b > 0.75 ? '#ffffff' : b > 0.4 ? '#a9b4f0' : '#6a6cb8')); if (b > 0.94) [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, c]) => set(x + a, y + c, rgb('#8f9ae0'))); }
const ridge = (pts, jag) => { const o = []; for (let i = 0; i < pts.length - 1; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1]; for (let x = x0; x < x1; x++) o[x] = y0 + ((y1 - y0) * (x - x0)) / (x1 - x0); } let j = 0; return o.map((y) => { j = Math.max(-jag, Math.min(jag, j + (rnd() - 0.5) * 1.8)); return Math.round(y + j); }); };
const fill = (r, base, lit) => r.forEach((top, x) => {
  for (let y = top; y < H; y++) {
    const d = y - top, sx = Math.round(x + d * 0.34 + Math.sin(y / 5) * 2.5 + Math.sin(y / 13) * 4); // ridge line slants and wobbles downhill
    const rising = (r[sx + 5] ?? top) < (r[sx - 5] ?? top);
    set(x, y, rising && (d / 62) * 16 < bay[y % 4][x % 4] ? lit : base);
  }
});
fill(ridge([[0, 165], [70, 140], [150, 158], [240, 135], [330, 160], [430, 146], [540, 150], [640, 165]], 3), rgb('#3a2468'), rgb('#4d2d7a'));
// Four summits with the saddle between the two highest
fill(ridge([[0, 215], [120, 205], [210, 176], [262, 142], [300, 104], [318, 78], [330, 84], [346, 112], [366, 121], [392, 108], [412, 88], [424, 92], [446, 122], [474, 140], [500, 134], [530, 160], [580, 190], [640, 215]], 2), rgb('#1d1650'), rgb('#33256f'));
const city = ridge([[0, 214], [160, 219], [360, 213], [520, 218], [640, 214]], 1);
fill(city, rgb('#120f3b'), rgb('#120f3b'));
for (let x = 0; x < W; ) { const w = 5 + Math.floor(rnd() * 12), h = 4 + Math.floor(rnd() ** 2 * 34), top = city[x] - h; for (let i = 0; i < w; i++) for (let y = top; y < H; y++) set(x + i, y, rgb('#151143')); for (let i = 1; i < w - 1; i += 2) for (let y = top + 2; y < city[x] + 14; y += 3) if (rnd() > 0.62) set(x + i, y, rgb(rnd() > 0.25 ? '#ffd27a' : '#7fd8f2')); x += w + Math.floor(rnd() * 4); }
for (let x = 0; x < W; x++) for (let y = 240; y < H; y++) set(x, y, (y - 240) / 30 * 16 > bay[y % 4][x % 4] ? rgb('#100e35') : [px[(y * W + x) * 3], px[(y * W + x) * 3 + 1], px[(y * W + x) * 3 + 2]]);
await sharp(px, { raw: { width: W, height: H, channels: 3 } }).png({ palette: true, colours: 48, dither: 0 }).toFile('public/art/skyline.png');
// Share card, 1200x630
const big = async (n, w) => sharp(`public/art/${n}.png`).resize(w, null, { kernel: 'nearest' }).toBuffer();
const title = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="300"><text x="600" y="150" text-anchor="middle" font-family="Jersey 15, monospace" font-size="170" fill="#ffd84a">David Soni</text><text x="600" y="225" text-anchor="middle" font-family="sans-serif" font-size="40" fill="#f7f6ff">Robotics developer: control, vision, simulation</text></svg>');
await sharp('public/art/skyline.png').resize(1494, 630, { kernel: 'nearest' }).extract({ left: 147, top: 0, width: 1200, height: 630 })
  .composite([{ input: title, left: 0, top: 10 }, { input: await big('puzzlebot-solo', 160), left: 180, top: 480 }, { input: await big('go2-solo', 160), left: 860, top: 480 }, { input: await big('fxteso-solo', 160), left: 520, top: 330 }])
  .png({ palette: true }).toFile('public/art/share.png');
console.log('art done');
