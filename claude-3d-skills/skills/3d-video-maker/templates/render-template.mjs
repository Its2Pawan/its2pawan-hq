import { chromium } from 'playwright-core';
import fs from 'node:fs';
const FPS=30,DUR=18;
const html=`<!DOCTYPE html><html><head><meta charset="utf-8"><style>
html,body{margin:0;width:720px;height:1280px;overflow:hidden;background:#1a0f2e;font-family:Arial,sans-serif}
#c{position:absolute;inset:0}
#cap{position:absolute;left:0;right:0;bottom:90px;text-align:center;color:#fff;font-size:44px;font-weight:900;text-shadow:3px 3px 0 #000,-2px -2px 0 #000,2px -2px 0 #000,-2px 2px 0 #000;padding:0 30px}
#title{position:absolute;top:70px;left:0;right:0;text-align:center;color:#ffd23f;font-size:58px;font-weight:900;text-shadow:4px 4px 0 #b3001b,-2px -2px 0 #000;opacity:0}
#vig{position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 55%,rgba(0,0,0,.55) 100%);pointer-events:none}
</style><script type="importmap">{"imports":{"three":"/three.module.js"}}</script></head>
<body><canvas id="c" width="720" height="1280"></canvas><div id="vig"></div><div id="title">GOKU vs SAITAMA</div><div id="cap"></div>
<script type="module" src="/scene.js"></script></body></html>`;
fs.mkdirSync(new URL('../frames',import.meta.url),{recursive:true});
fs.writeFileSync(new URL('./scene.html',import.meta.url),html);
const exe=process.env.CHROME||'/home/hatch/.cache/ms-playwright/chromium-1260/chrome-linux64/chrome';
const browser=await chromium.launch({executablePath:exe,args:['--no-sandbox','--use-gl=swiftshader']});
const page=await browser.newPage({viewport:{width:720,height:1280}});
page.on('pageerror',e=>console.error('PAGEERROR',e.message));
await page.goto('http://127.0.0.1:8765/scene.html');
await page.waitForFunction(()=>window.__ready===true,{timeout:30000});
const only=process.argv[2]?process.argv[2].split(',').map(Number):null;
const frames=only||Array.from({length:FPS*DUR},(_,i)=>i);
for(const f of frames){
 await page.evaluate(t=>window.setTime(t),f/FPS);
 await page.screenshot({path:new URL(`../frames/f${String(f).padStart(4,'0')}.png`,import.meta.url).pathname});
 if(f%90===0)console.log('frame',f);
}
await browser.close();console.log('done',frames.length);
