// Recolours the trajectory plots from the Lab 4.2 report (target = black, measured = green) to the site palette.
// Usage: node scripts/recolour-xarm.mjs <folder with x42-002.png, x42-003.png, x42-004.png, x42-011.png>
import sharp from 'sharp';
const dir = process.argv[2];
const jobs = [
  // tight crops around the figure eight, all at the same real scale
  ['x42-002', 'path-none', { left: 275, top: 32, width: 263, height: 346 }],
  ['x42-003', 'path-sine', { left: 274, top: 35, width: 263, height: 346 }],
  ['x42-004', 'path-random', { left: 271, top: 34, width: 263, height: 346 }],
  ['x42-011', 'path-filtered', { left: 254, top: 31, width: 306, height: 402 }],
];
for (const [f, out, box] of jobs) {
  const { data, info } = await sharp(`${dir}/${f}.png`).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 3) {
    const [r, g, b] = data.subarray(i, i + 3);
    const green = Math.max(0, Math.min(1, (g - Math.max(r, b)) / 105));
    const ink = 1 - Math.min(r, g, b) / 255;
    const base = [24, 21, 72], line = [205, 210, 244], hi = [255, 216, 74];
    for (let k = 0; k < 3; k++) data[i + k] = green > 0.12 ? base[k] + (hi[k] - base[k]) * Math.min(1, green * 1.15) : base[k] + (line[k] - base[k]) * Math.min(1, Math.max(0, ink - 0.07) * 1.1);
  }
  await sharp(data, { raw: info }).extract(box).resize(526).png().toFile(`src/assets/xarm/${out}.png`);
}
