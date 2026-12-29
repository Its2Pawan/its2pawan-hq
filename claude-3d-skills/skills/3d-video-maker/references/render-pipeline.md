# Render Pipeline (verified local)

Scene HTML deterministic rakho: `window.setTime = (t) => { update(t); renderer.render(scene, camera); }`

Playwright frames:
```js
import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: '<chromium path>' });
const page = await browser.newPage({ viewport: { width: 720, height: 1280 } });
await page.goto('file:///path/scene.html');
for (let f = 0; f < FPS * DUR; f++) {
  await page.evaluate((t) => window.setTime(t), f / FPS);
  await page.screenshot({ path: `frames/f${String(f).padStart(4,'0')}.png` });
}
```
Chromium: ~/.cache/ms-playwright/chromium-*/chrome-linux/chrome (check karo).
Three.js local: ~/workspace/tools/threejs/node_modules/three/build/three.module.js
importmap se file:// load karo, CDN par depend mat karo.

FFmpeg encode + audio:
```bash
ffmpeg -framerate 30 -i frames/f%04d.png -i audio.wav -c:v libx264 -crf 18 \
  -pix_fmt yuv420p -c:a aac -shortest final.mp4
ffprobe -v error -show_entries stream=width,height,r_frame_rate,duration \
  -show_entries format=duration final.mp4
```
Audio synth: ffmpeg sine bursts (impact 60Hz decay), anoisesrc whoosh bandpass,
riser sine sweep. Copyright music kabhi nahi.
