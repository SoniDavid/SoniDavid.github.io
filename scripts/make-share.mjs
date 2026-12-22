// Share card (public/art/share.png), rendered with the site's own CSS, fonts and sprites.
// Needs playwright-core and a Chromium-based browser, and the preview server on :4321:
//   npx astro preview --port 4321 &   BROWSER=/usr/bin/brave-browser node scripts/make-share.mjs
import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: process.env.BROWSER || '/usr/bin/brave-browser', args: ['--disable-gpu'] });
const p = await (await b.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })).newPage();
await p.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
const css = `
  html,body{margin:0;width:1200px;height:630px;overflow:hidden;scroll-behavior:auto}
  .card{position:relative;width:1200px;height:630px;background:#100e35 url(/art/skyline.png) 62% bottom/auto 100% repeat-x;image-rendering:pixelated;overflow:hidden}
  .card img{position:absolute;image-rendering:pixelated}
  .ground{position:absolute;inset:auto 0 0;height:0;border-bottom:8px solid #2d2a72}
  .t{position:absolute;background:var(--term);border:4px solid var(--frame);border-radius:8px;box-shadow:0 0 0 3px #0a0924,0 10px 0 3px rgb(6 5 26/.5);overflow:hidden}
  .bar{background:linear-gradient(180deg,var(--win-top),var(--win-bottom));border-bottom:4px solid var(--frame);padding:6px 16px;font:400 20px/1.3 var(--menu);color:var(--text)}
  .scr{padding:22px 30px 26px;font:400 21px/1.55 var(--menu);color:var(--soft)}
  .scr p{margin:0;white-space:pre}
  .ps{color:var(--cyan)} .c{color:var(--text)} .ok{color:var(--green)} .br{color:var(--frame-dim)}
  h1{font:400 132px/0.8 var(--display);color:var(--yellow);text-shadow:6px 6px 0 #a34a1c;margin:22px 0 14px}
  .role{font:400 27px/1.35 var(--body);color:var(--text)}
  .url{font:400 28px/1 var(--menu);color:var(--cyan);margin-top:14px}
`;
const robots = (y0) => `
  <div class="ground"></div>
  <img src="/art/pool.png" style="left:34px;bottom:8px;width:216px">
  <img src="/art/vanttec-solo.png" style="left:98px;bottom:23px;width:96px">
  <img src="/art/puzzlebot-solo.png" style="left:290px;bottom:8px;width:96px">
  <img src="/art/stacker-solo.png" style="left:430px;bottom:8px;width:96px">
  <img src="/art/truck-solo.png" style="left:580px;bottom:8px;width:96px">
  <img src="/art/go2-solo.png" style="left:740px;bottom:8px;width:96px">
  <img src="/art/hexa-solo.png" style="left:1060px;bottom:70px;width:104px">`;
const ok = (s) => `<p><span class="br">[</span><span class="ok">  OK  </span><span class="br">]</span> Started ${s}.service</p>`;
const variants = {
  // The hero as it looks on the site: terminal on the left, drones in the sky
  A: `<div class="card">
    <div class="t" style="left:48px;top:34px;width:760px">
      <div class="bar">soni@monterrey: ~</div>
      <div class="scr">
        <p><span class="ps">soni@monterrey:~$</span> <span class="c">sudo systemctl start david-soni.service</span></p>
        ${ok('control')}${ok('vision')}${ok('simulation')}
        <h1>David Soni</h1>
        <div class="role">Robotics developer: control, vision, simulation</div>
        <div class="url">sonidavid.github.io</div>
      </div>
    </div>
    <img src="/art/fxteso-solo.png" style="left:900px;top:120px;width:160px">
    <img src="/art/x500-solo.png" style="left:1010px;top:300px;width:130px">
    ${robots()}
  </div>`,
};
await p.addStyleTag({ content: css });
for (const [k, html] of Object.entries(variants)) {
  await p.evaluate((h) => { document.body.innerHTML = h; scrollTo(0, 0); }, html);
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
  await p.screenshot({ path: 'public/art/share.png' });
}
await b.close();
