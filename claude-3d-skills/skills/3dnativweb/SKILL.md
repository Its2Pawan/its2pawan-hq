---
name: 3dnativweb
description: MAX cinematic 3D websites — scroll story, real-estate fly-in, flavor product, code-frame animator, living world (8 techniques), tower digital twin, template library, train booking, blockout-to-final texture. Three.js/R3F + GSAP ScrollTrigger + Lenis + GLSL. Use when user says "3dnativWeb", cinematic 3D site, scroll 3D website, 3D product/real-estate/train site, immersive landing page.
---

# 3dnativWeb MAX — Cinematic 3D Website System

Clean-room skill. Reels se inspired modes (DhchfClT-ln scroll story, DhKJ91DxuU5 estate,
DhVnkXhhyNf flavor, DfWy0LqMaYI animator, DhdsIP4JTkJ world-8, Dg0Vjp_NdU4 tower twin,
DfNjy41O_KF templates, DgqLV6WxPJv train, DhdtP5HztwM blockout/texture).
Kisi reel ka guide/site/character copy nahi — sirf technique, apna original design.

**Golden rules (kabhi todna mat):**
1. Single-HTML final kabhi nahi. Hamesha multi-file project (Vite+TS) + GitHub push + Vercel host + live URL verify.
2. Mobile screenshot (390×844) bina "done" mat bolo. Desktop proof nahi hai.
3. Fake price/claim kabhi nahi — price "on request", Blender/photoreal claim nahi, fake volumetrics/reflection ko fake hi bolo.
4. Content canvas par depend nahi — WebGL fail ho to bhi page padha jaye.
5. 60fps desktop / 30fps+ mobile budget hard hai; visual uske baad.

---

## 1. Stack decision

| Route | Kab | Stack |
|---|---|---|
| Vanilla MAX (default) | Landing, product, estate, train | Vite + TypeScript + Three.js + GSAP ScrollTrigger + Lenis + GLSL shaders |
| React | App-state heavy (cart, booking flow) | R3F + drei + zustand + Lenis |
| Static demo | Sirf proof-of-concept | Ek HTML + local lib/ — final kabhi nahi, label "demo" |

Fonts: display (Clash Display / Space Grotesk / Archivo Expanded) + mono labels (JetBrains Mono / Space Mono).
Inter/Roboto/Arial avoid. Ek accent color, near-black ya ek theme bg, huge outline type.

Project layout (hamesha):
```
project/
  index.html            # shell + SEO meta + poster fallback
  package.json  vite.config.ts  tsconfig.json
  src/
    main.ts             # boot, mode router, Lenis+GSAP wiring
    scene.ts            # renderer, camera, lights, resize, pause
    modes/              # scroll.ts estate.ts flavor.ts animator.ts world.ts tower.ts train.ts templates.ts
    shaders/            # *.vert *.frag (import ?raw)
    ui/                 # panels, chips, ticket, hotspot DOM
    style.css
  public/               # GLB (Draco), KTX2 textures, poster.jpg
  README.md             # badges, live URL, run commands
```

## 2. Core architecture

1. **Fixed canvas** z-0, content z-1, vignette/grain overlay pointer-events:none.
2. **One scene, many acts** — hero groups path par (z/x), camera travel karta hai, object teleport nahi.
3. **Scroll = master timeline** GSAP scrub 0.8–1.2, pin per act ya `end:"+=400%"`.
4. **Camera keyframes** har act: `{pos:Vector3, lookAt:Vector3, fov}` tween `power2.inOut`.
5. **Lenis** smooth scroll, ek hi raf (gsap ticker), `lenis.on('scroll', ScrollTrigger.update)`.
6. **Mode router** — nav chips + hash deep-link (`#estate #flavor #world #tower #train`), mode switch par purana scene dispose.
7. **Dispose discipline** — geometry/material/texture dispose, listeners remove; mode switch leak = mobile crash.

```ts
// scene.ts — renderer core
import * as THREE from 'three'
export function createStage(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1.5 : 2))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.outputColorSpace = THREE.SRGBColorSpace
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(45, innerWidth/innerHeight, 0.1, 200)
  const clock = new THREE.Clock()
  let running = true
  new IntersectionObserver(([e]) => running = e.isIntersecting).observe(canvas)
  document.addEventListener('visibilitychange', () => running = !document.hidden)
  function loop(tick: (dt:number, t:number)=>void) {
    renderer.setAnimationLoop(() => { if (running) tick(clock.getDelta(), clock.elapsedTime) })
  }
  addEventListener('resize', () => {
    camera.aspect = innerWidth/innerHeight; camera.updateProjectionMatrix()
    renderer.setSize(innerWidth, innerHeight)
  })
  renderer.setSize(innerWidth, innerHeight)
  return { renderer, scene, camera, loop }
}
```

```ts
// main.ts — Lenis + GSAP single raf
import Lenis from 'lenis'; import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
const lenis = new Lenis({ lerp: 0.09 })
lenis.on('scroll', ScrollTrigger.update)
gsap.ticker.add(t => lenis.raf(t * 1000))
gsap.ticker.lagSmoothing(0)
```

```css
/* style.css — mobile visibility rules (Pawan phone bug se seekha) */
canvas#gl { position:fixed; inset:0; width:100dvw; height:100dvh; z-index:0; display:block }
main { position:relative; z-index:1 }
.vignette { position:fixed; inset:0; z-index:2; pointer-events:none;
  background:radial-gradient(120% 90% at 50% 40%, transparent 55%, rgba(0,0,0,.55)) }
h1.display { font-size:clamp(34px,10.2vw,110px); line-height:.92; overflow-wrap:normal; word-break:normal }
html,body { overflow-x:hidden; background:#05070c; color:#eef2ff }
.chip, button { min-height:44px; min-width:44px }
nav.modes { display:flex; gap:8px; overflow-x:auto; scrollbar-width:none }
@media (prefers-reduced-motion: reduce) { * { animation:none!important; transition:none!important } }
```

## 3. Scene craft (har mode me)

- **Light rig:** key DirectionalLight (shadow sirf desktop, 1024 map) + rim PointLight accent + hemisphere fill + RoomEnvironment PMREM low intensity.
- **Materials:** hero `MeshPhysicalMaterial` clearcoat; baaki `MeshStandardMaterial`; glass `transmission` sirf desktop (mobile opacity fake).
- **Atmosphere:** `scene.fog = new THREE.Fog(bg, near, far)` bg se match; particles InstancedMesh/Points 1 draw call.
- **Post:** bloom (UnrealBloomPass, threshold .85) desktop only; vignette/grain CSS se.
- **Parallax:** pointer lerp ±0.3, touch par off.
- **GLSL hero:** shader plane/sphere (aurora/noise fresnel) background ko zinda rakhta hai, sasta hai.

```glsl
// shaders/aurora.frag — fresnel + fbm glow (hero shell)
precision highp float; varying vec3 vN; varying vec3 vW; uniform float uTime; uniform vec3 uAccent;
float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
void main(){
  vec3 V = normalize(cameraPosition - vW);
  float fres = pow(1.0 - abs(dot(V, normalize(vN))), 2.5);
  float n = noise(vW.xy*1.4 + uTime*0.15) * noise(vW.zy*1.1 - uTime*0.1);
  gl_FragColor = vec4(uAccent * (fres*1.6 + n*0.35), 1.0);
}
```

## 4. Modes — full spec

### 4.1 Scroll Story (DhchfClT-ln)
Storyboard 4–6 acts: har act = 1 camera shot + 1 headline + 1 proof + 1 CTA max.
Acts path par rakho (z = -i*14), camera keyframes scrub.
Text: manual line spans, yPercent+clip reveal, outline text (`-webkit-text-stroke`) depth ke liye.
Pinned sub-steps: product rotate/explode scrub ke andar.
Checklist: ☐ acts storyboard ☐ grey-box camera path ☐ text layer ☐ materials ☐ mobile fallback ☐ har act screenshot.

```ts
const acts = [ {pos:[0,1.6,7], look:[0,1,0]}, {pos:[3.4,2.2,-6], look:[0,1.2,-12]} /* ... */ ]
const tl = gsap.timeline({ scrollTrigger:{ trigger:'#story', start:'top top', end:'+=400%', scrub:1, pin:true } })
acts.forEach((a,i)=>{ if(!i) return
  tl.to(camera.position,{x:a.pos[0],y:a.pos[1],z:a.pos[2],ease:'power2.inOut'}, i)
    .to(lookTarget,{x:a.look[0],y:a.look[1],z:a.look[2],ease:'power2.inOut'}, i) })
// loop me: camera.lookAt(lookTarget)
```

### 4.2 Real Estate fly-in (DhKJ91DxuU5)
Procedural tower: floors = instanced slabs + window emissive grid (InstancedMesh, per-instance color).
Floor chips → selected floor windows accent + camera frame tween.
Flat select → unit panel (type/area/facing, price **on request**).
Fly-into-home: camera window tak push → fade cut → interior room (walls/furniture boxes), drag look-around yaw/pitch clamp ±0.6/±0.35.
Day/night: sky color, fog, window emissive, lamp point lights, key light — ek GSAP tween se morph.
Data model: `{floors:[{n, flats:[{id,type,areaSqft,facing,status}]}]}` — status sold/available rang se.

### 4.3 Flavor Product (DhVnkXhhyNf)
Bottle/can hero (lathe geometry), floating ingredient spheres orbit `sin(t+i)*0.15` bob.
Flavor pick → bottle color/emissive + ingredients + CSS `--accent` ek saath GSAP color tween + spin flourish `rotation.y += PI*2`.
Pick-your-glass grid → scale morph (classic 1 / tall 1.25y / mug 0.8y+handle torus).
Price slot CMS/real data se; demo me "Add — price on request". Cart count state, toast.

### 4.4 Code-Frame Animator (DfWy0LqMaYI)
Shot list pehle likho: har shot = camera move + light cue + motion + sound hit + easing naam.
Checklist: ☐ shot list ☐ camera keyframes ☐ light rig ☐ easing (power/back/elastic naam ke saath) ☐ sound sync beat grid ☐ export frames (canvas capture / MediaRecorder).
WebAudio synth hits (oscillator+gain envelope) demo me; asli me voice-studio/BGM beat sync.
**Sach: browser code animation hai, Blender nahi — claim kabhi mat karo.**

### 4.5 Living World — 8 techniques (DhdsIP4JTkJ)
1. **Cloth sim** verlet: grid particles, distance constraints 2 iterations, top row pinned, wind `sin(t+y)*force`.
2. **Procedural geometry** displaced plane terrain (noise height), dodecahedron rocks flat-shaded, ledges/windows instanced boxes.
3. **Rigged character** bone hierarchy groups hips→torso→head/arms, legs; procedural idle/walk sin swing. **Original hero — copied character (Batman type) kabhi nahi.** Sub-characters: bot spheres bob/rotate, emissive eyes.
4. **PBR** MeshPhysicalMaterial clearcoat/metalness/roughness, ACES; measured values physicallybased.info se.
5. **Emissive maps** chest ring, visor, windows, signs — bloom ke saath glow.
6. **Volumetric fog fake** additive transparent cones (light shafts) + scene fog. Real volumetrics claim mat karo.
7. **Rain particles** Points buffer fall+recycle, streak shader optional, toggle.
8. **Planar reflection fake** mirrored clone scale.y=-1 opacity .28 + glossy floor; real Reflector desktop-only.
Har technique toggle chip do — user ek-ek karke on/off karke seekhe, FPS counter dikhao.

```ts
// verlet cloth core
type P = { pos:THREE.Vector3; prev:THREE.Vector3; pinned:boolean }
function stepCloth(ps:P[], cons:[number,number,number][], wind:number, dt:number){
  for (const p of ps){ if(p.pinned) continue
    const v = p.pos.clone().sub(p.prev).multiplyScalar(0.98)
    p.prev.copy(p.pos); p.pos.add(v); p.pos.y -= 9.8*dt*dt; p.pos.z += wind*dt*dt }
  for (let k=0;k<2;k++) for (const [a,b,rest] of cons){
    const pa=ps[a], pb=ps[b], d=pb.pos.clone().sub(pa.pos), diff=(d.length()-rest)/d.length()
    if(!pa.pinned) pa.pos.addScaledVector(d, diff*0.5)
    if(!pb.pinned) pb.pos.addScaledVector(d, -diff*0.5) }
}
```

### 4.6 Tower Digital Twin (Dg0Vjp_NdU4)
Cutaway tower: slabs + back/side walls + transparent glass front (opacity .18).
Room blocks rang-coded: living/kitchen/bedroom/bath legend ke saath. Hotspot dots (sprite/DOM projected).
Levels Arrival/Residences/Penthouse chips → floor emissive + camera reframe. Unit A/B select.
Room hotspot click → camera room ke saamne fly. Time slider 0–24 → sun angle/intensity, sky HSL, window emissive.
Book-viewing CTA request state (form backend na ho to mailto/WhatsApp link, fake success nahi).

### 4.7 Template Library (DfNjy41O_KF)
Layout cards: e-commerce hero, agency scroll, flavor, estate, tower, world, train.
Click = wahi mode live load. Copy-prompt section har layout ka, Copy button clipboard + fallback.
Dark cinematic: near-black, ek accent, huge outline type, mono tags, particles, ek CTA/act.

### 4.8 Train Booking (DgqLV6WxPJv)
Exterior hero (procedural train boxes + desert gradient) → class select Economy/Premium/Royal Suite.
Top-down coach: seat grid InstancedMesh, raycast tap select, booked seats grey/disabled.
Live digital ticket card: class, seat (12A), route slot, QR placeholder (fake QR claim nahi).
Price on request (demo) / real fare data ho to wahi. Seat select par ticket update animation.

```ts
const ray = new THREE.Raycaster(), ptr = new THREE.Vector2()
canvas.addEventListener('pointerdown', e => {
  ptr.set(e.clientX/innerWidth*2-1, -(e.clientY/innerHeight)*2+1)
  ray.setFromCamera(ptr, camera)
  const hit = ray.intersectObject(seatMesh)[0]
  if (hit?.instanceId != null) selectSeat(hit.instanceId) // ticket UI update
})
```

### 4.9 Blockout → Final + Texture (DhdtP5HztwM)
Stages, har stage screenshot: blockout low-poly → wireframe → lighting pass → materials/texture → final.
Stage slider UI: ek hi scene, material/lighting preset morph (wireframe on/off, light intensity, texture swap).
Texture: PBR maps albedo/normal/roughness/AO; source ambientCG CC0 + Poly Haven; values physicallybased.info.
Pipeline: 2K desktop / 1K mobile, KTX2 (basis) ya WebP, `texture.colorSpace = SRGBColorSpace` albedo par sirf, anisotropy cap 4 mobile.
**Sach: Blender photoreal yahan nahi (no GPU/Blender) — Three.js approximation hi milega, waisa hi bolo.**

## 5. Performance budget (hard)

| Metric | Desktop | Mobile |
|---|---|---|
| FPS | 60 | 30+ |
| DPR cap | 2 | 1.5 |
| Draw calls | <100 | <60 |
| Triangles | <500k | <200k |
| Texture | ≤2048 | ≤1024 |
| GLB hero | <3MB Draco | <2MB |
| JS bundle | <600KB gzip | same |

Instancing repeat par, merge static geometry, lazy-load act 2+ assets idle me,
pause offscreen/hidden, reduced-motion = static acts + fade, WebGL fail = poster + normal page.
FPS check: `renderer.info.render.calls` log + rAF delta average screenshot ke saath report karo.

## 6. Mobile rules (phone bug lessons)
- Canvas fixed 100dvw/100dvh z-0; hero bada + emissive/shader bright dark bg par — background khali kala = fail.
- Camera <700px par door (pos * 1.35), FOV +6.
- Type clamp, overflow-x hidden, display word-break nahi, nav horizontal scroll, 44px targets.
- Particles half, post off, pin duration kam, shadow off.
- Verify 390×844 screenshot har mode ka. Text canvas ke peeche chhupa = fail.

## 7. Copy prompts (dusre AI ko dene ke liye ready)

**Scroll story:** "Build a Vite+TypeScript+Three.js cinematic scroll site. Fixed WebGL canvas z-0, Lenis+GSAP ScrollTrigger scrubbed camera through 5 acts, huge outline display type, one accent on near-black, instanced particles, DPR cap 2/1.5, mobile 390px verified, reduced-motion fallback, no fake prices. Push GitHub, deploy Vercel, give live URL + mobile screenshot."

**Estate:** "Procedural 3D tower, floor/flat select with unit panel (price on request), fly-into-home interior drag look-around, day/night morph, instanced windows. Vite+TS+Three.js, mobile-first, GitHub+Vercel live."

**Flavor:** "3D product hero with floating ingredients, flavor pick morphs bottle+theme color, pick-your-glass scale grid, add-to-cart state. No fake prices."

**World:** "Living 3D world: verlet cloth, procedural terrain, original rigged hero + sub-bots, PBR clearcoat, emissive, fake volumetric shafts, rain toggle, mirrored reflection floor. Each technique toggleable, FPS counter."

**Tower twin:** "Cutaway digital-twin tower, color-coded rooms, hotspots fly camera, Arrival/Residences/Penthouse levels, 0–24 time slider, book-viewing CTA."

**Train:** "3D train booking: class select, top-down coach seat raycast select, live ticket card updates. Price on request unless real fare given."

## 8. Hosting rule (GitHub + Vercel, hamesha)
1. Public repo `Its2Pawan/<project>` root me code (nested folder/zip repo me nahi), README badges + live URL + run commands, topics/tags.
2. Push batch ~10-20 files; `.env`/token kabhi commit nahi; blocked extensions (.apk/.exe/.key etc) kabhi nahi.
3. Vercel deploy (ALLAY-XD-20 team; Its2Pawan commit deploy blocked ho to ALLAY-XD-20 se trigger).
4. Live URL khol kar verify: hero 3D visible, console error zero, mobile width check. URL + screenshot hi "done" proof hai.
5. Build fail ho to fix karke redeploy — "ready hai" bolna host kiye bina galat hai.

## 9. Build order + verify checklist
1. ☐ Storyboard/mode select 2. ☐ Grey-box + camera 3. ☐ UI/text layer 4. ☐ Materials/light/texture
5. ☐ Mobile + reduced-motion + no-WebGL 6. ☐ `npm run build` pass 7. ☐ GitHub push 8. ☐ Vercel live
9. ☐ Desktop + 390×844 screenshot har mode 10. ☐ FPS/draw-calls report 11. ☐ Live URL user ko

Fail signs: kala background, text overflow, horizontal scroll, CTA <44px, console error,
fake price, single-HTML final, host bina done claim. Ek bhi ho to fix, fir report.

## 10. Reference implementations
- App: `~/workspace/your_files/3dnativweb-app/` (Vite+TS, dist verified) — GitHub `Its2Pawan/3dnativweb-app`
- Demo modes: `~/workspace/your_files/3dnativweb-demo/` (7 modes, offline lib/)
- Templates: `~/workspace/custom-skills/3dnativweb/templates/`
- Related skills: browser-game-visuals, pbr-resources, motion-graphics, humanoit-characters, gamedev-router
