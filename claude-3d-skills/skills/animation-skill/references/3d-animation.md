# 3D Animation — Practical Reference

Browser 3D, Blender automation aur heavy AI video tools ke liye quick, production-ready guide. Rule simple hai: pehle scene ko fast rakho, phir pretty banao. Pretty lekin 12 FPS = trash.

---

## 1. 3D Tools — Kab Kya Use Karein

| Tool | Best for | Notes |
|---|---|---|
| **Three.js** | Browser 3D — websites, product viewers, games, interactive scenes, portfolio hero sections | WebGL/WebGPU, koi install nahi, sabse fast iteration. Default choice jab output web par chalna hai. |
| **Blender + MCP-for-Blender** | AI-controlled 3D — modeling, materials, lighting, render, animation jo code se control ho | MCP server Blender ko AI agent se jodta hai: agent scene bana sakta hai, objects/materials/light set kar sakta hai, render trigger kar sakta hai. Heavy modeling/render ke liye, phir GLB export karke Three.js me load karo. |
| **ComfyUI / Wan 2.2** | AI video generation (text/image-to-video) | ⚠️ **GPU heavy — clone only.** Local run ke liye strong NVIDIA GPU + bahut VRAM chahiye. Repo clone/setup reference ke liye rakho, bina proper GPU ke run karne ki koshish mat karo; output chahiye to hosted/Colab-type GPU use karo. |

**Pipeline jo kaam karta hai:**
1. Blender (MCP se ya manually) → model + UV + PBR textures
2. Export `.glb` (Draco/Meshopt compression ke saath)
3. Three.js me load, lighting + post-processing, web par deploy
4. Wan 2.2 sirf tab, jab AI-generated video clip chahiye aur GPU available ho

---

## 2. Three.js Scene — Minimal Boilerplate

```js
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); // mobile par cap zaroor
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b0e1a);

const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 200);
camera.position.set(6, 4, 8);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

const sun = new THREE.DirectionalLight(0xffffff, 3);
sun.position.set(8, 12, 6);
sun.castShadow = true;
scene.add(sun, new THREE.AmbientLight(0x8899ff, 0.4));

const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const t = clock.getElapsedTime();
  controls.update();
  renderer.render(scene, camera);
});

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
```

Animation hamesha **delta/time-based** rakho, frame-count-based nahi — warna 120Hz screen par sab double speed chalega.

```js
const delta = clock.getDelta();
mesh.rotation.y += delta * 0.8; // radians per second
```

---

## 3. Procedural Modeling

Code se geometry banana — terrain, rocks, trees, city blocks, abstract shapes. Asset download ka jhanjhat nahi, har baar unique.

### Noise displacement (terrain / rock)

Vertex positions ko noise se displace karo, phir normals recompute karo.

```js
// simple value-noise substitute; real project me simplex-noise package use karo
function noise2(x, y) {
  return Math.sin(x * 1.7) * Math.cos(y * 1.3) + Math.sin((x + y) * 0.6);
}

const geo = new THREE.PlaneGeometry(40, 40, 128, 128);
geo.rotateX(-Math.PI / 2);
const pos = geo.attributes.position;
for (let i = 0; i < pos.count; i++) {
  const x = pos.getX(i), z = pos.getZ(i);
  pos.setY(i, noise2(x * 0.15, z * 0.15) * 1.6);
}
geo.computeVertexNormals(); // lighting sahi karne ke liye mandatory
```

Tips:
- **Octaves** add karo: badi noise (pahad) + chhoti noise (detail). Ek hi frequency = boring, smooth blob.
- Segment count = detail vs performance. Terrain ke liye 128×128 theek hai; 512×512 mobile ko maar dega.
- Seed fixed rakho taaki har reload par scene same dikhe (debug easy hota hai).

### Instanced geometry

Ek hi geometry ki hazaaron copies (trees, grass, buildings, stars) — detail section 5 me.

---

## 4. PBR Materials

`MeshStandardMaterial` (ya `MeshPhysicalMaterial` glass/clearcoat ke liye) physically-based hai: light real physics jaisi behave karti hai.

| Property | Matlab | Typical values |
|---|---|---|
| `roughness` | Surface kitni rough hai. 0 = mirror, 1 = matte | Metal 0.2–0.4, plastic 0.4–0.6, stone/wood 0.8–1 |
| `metalness` | Metal hai ya nahi. Beech ki value rarely sahi hoti hai | Metal = 1, baaki sab = 0 |
| `map` | Base color texture | sRGB color space set karo |
| `normalMap` | Fake surface detail (bumps, scratches) bina extra geometry | Linear space, `normalScale` se strength |
| `roughnessMap` / `metalnessMap` | Per-pixel roughness/metalness variation | Grayscale textures |
| `aoMap` | Ambient occlusion — corners me soft darkness | UV2 chahiye hota hai |
| `emissive` + `emissiveIntensity` | Khud glow karna (section 8) | Bloom ke saath best |

```js
const tex = new THREE.TextureLoader();
const colorMap = tex.load('stone_color.jpg');
colorMap.colorSpace = THREE.SRGBColorSpace; // sirf color map par
colorMap.wrapS = colorMap.wrapT = THREE.RepeatWrapping;

const stone = new THREE.MeshStandardMaterial({
  map: colorMap,
  normalMap: tex.load('stone_normal.jpg'),
  roughnessMap: tex.load('stone_rough.jpg'),
  roughness: 1.0,   // map ke saath multiply hota hai
  metalness: 0.0,
});
```

Rules:
- **Environment map bina PBR adhoora hai.** Metals bina env map ke kaale dikhenge. `RoomEnvironment` ya HDRI (`.hdr`) + `PMREMGenerator` use karo.
- Color maps = `SRGBColorSpace`, data maps (normal/roughness/metalness) = linear (default). Ye galti sabse common hai — colors washed-out dikhte hain.
- Texture size power-of-two rakho (512, 1024, 2048) — mipmaps sahi bante hain.

```js
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
```

---

## 5. Instancing — Performance Ka Sabse Bada Hathiyaar

Har mesh = ek **draw call**. 5,000 alag tree meshes = 5,000 draw calls = FPS dead, chahe GPU kitna bhi strong ho (CPU bottleneck). `InstancedMesh` same geometry+material ki saari copies **ek draw call** me bhejta hai.

```js
const treeGeo = new THREE.ConeGeometry(0.6, 2.2, 7);
const treeMat = new THREE.MeshStandardMaterial({ color: 0x2e7d32, roughness: 0.9 });
const COUNT = 2000;
const trees = new THREE.InstancedMesh(treeGeo, treeMat, COUNT);

const dummy = new THREE.Object3D();
const color = new THREE.Color();
for (let i = 0; i < COUNT; i++) {
  dummy.position.set((Math.random() - 0.5) * 80, 1.1, (Math.random() - 0.5) * 80);
  dummy.rotation.y = Math.random() * Math.PI * 2;
  const s = 0.7 + Math.random() * 0.9;
  dummy.scale.setScalar(s);
  dummy.updateMatrix();
  trees.setMatrixAt(i, dummy.matrix);
  trees.setColorAt(i, color.setHSL(0.33, 0.6, 0.25 + Math.random() * 0.2)); // per-instance color
}
trees.castShadow = true;
scene.add(trees);
```

Rules:
- Draw calls target: **desktop < 500, mobile < 150** (rough guide). Check: `renderer.info.render.calls`.
- Animated instances: matrix update karke `trees.instanceMatrix.needsUpdate = true`. Hazaaron instances har frame CPU par update karna mehenga hai — static rakho ya shader me animate karo.
- Alag-alag geometry/material chahiye to har type ka alag `InstancedMesh` banao (trees ek, rocks ek, grass ek).

---

## 6. Shadow Mapping

```js
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap; // soft edges, default se better

sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);        // 1024 mobile, 2048 desktop, 4096 sirf hero shots
sun.shadow.camera.left = -20;              // shadow camera bounds — scene ke hisaab se tight rakho
sun.shadow.camera.right = 20;
sun.shadow.camera.top = 20;
sun.shadow.camera.bottom = -20;
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 40;
sun.shadow.bias = -0.0004;                 // acne (stripes) fix
sun.shadow.normalBias = 0.02;              // curved surfaces par acne fix
```

Har mesh par:
```js
mesh.castShadow = true;    // shadow phenkega
mesh.receiveShadow = true; // shadow lega (ground zaroor)
```

Rules:
- **Shadow camera bounds jitne tight, shadow utni sharp.** Poore 200-unit scene ko cover karoge to 2048 map bhi blurry/blocky lagega. Sirf camera ke aas-paas ka area cover karo.
- Shadow-casting lights kam rakho — har ek poora scene dobara render karta hai. Ek directional (sun) usually kaafi hai.
- Chhoti/far objects ka `castShadow = false` rakho. Grass/particles kabhi cast nahi karte.
- Mobile: mapSize 1024, ya shadows off karke fake blob shadow (dark circle texture) — dikhta almost same, cost zero.

---

## 7. Water Shader

Realistic water = custom `ShaderMaterial`: moving normals (do normal maps opposite directions me scroll), fresnel (angle par reflection zyada), depth-based color. Simple stylized version:

```js
const waterMat = new THREE.ShaderMaterial({
  transparent: true,
  uniforms: {
    uTime: { value: 0 },
    uColorDeep: { value: new THREE.Color(0x06304d) },
    uColorShallow: { value: new THREE.Color(0x2fa8c9) },
  },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    varying vec3 vWorldPos;
    uniform float uTime;
    void main() {
      vUv = uv;
      vec3 p = position;
      p.z += sin(p.x * 0.8 + uTime * 1.6) * 0.06
           + cos(p.y * 1.1 + uTime * 1.2) * 0.06; // gentle waves (plane XY me hai)
      vec4 wp = modelMatrix * vec4(p, 1.0);
      vWorldPos = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`,
  fragmentShader: /* glsl */`
    varying vec2 vUv;
    varying vec3 vWorldPos;
    uniform float uTime;
    uniform vec3 uColorDeep;
    uniform vec3 uColorShallow;
    void main() {
      // do moving sine "normal" layers se sparkle pattern
      float n1 = sin((vUv.x * 40.0) + uTime * 1.4) * sin((vUv.y * 40.0) - uTime * 1.1);
      float n2 = sin((vUv.x * 90.0) - uTime * 2.0) * sin((vUv.y * 90.0) + uTime * 1.7);
      float sparkle = smoothstep(0.75, 1.0, n1 * 0.5 + n2 * 0.5);
      // fresnel: grazing angle par shallow/sky color zyada
      vec3 viewDir = normalize(cameraPosition - vWorldPos);
      float fresnel = pow(1.0 - max(viewDir.y, 0.0), 2.0);
      vec3 col = mix(uColorDeep, uColorShallow, fresnel * 0.7 + sparkle * 0.5);
      gl_FragColor = vec4(col, 0.88);
    }`,
});
const water = new THREE.Mesh(new THREE.PlaneGeometry(60, 60, 64, 64), waterMat);
water.rotation.x = -Math.PI / 2;
scene.add(water);
// loop me: waterMat.uniforms.uTime.value = t;
```

Upgrade path:
- Normal map texture do directions me scroll karke normals perturb karo → real specular sun glints.
- Three.js ka ready-made `Water` addon (`three/addons/objects/Water.js`) ocean ke liye — reflection ke saath, lekin heavy hai; mobile par custom shader better.
- Foam edges ke liye depth texture chahiye (advanced) — stylized scenes me skip karo.

---

## 8. Emissive Lighting + Bloom

Neon, screens, lava, magic glow: material ko `emissive` do, phir bloom post-process usse glow me badal deta hai. Bina bloom ke emissive sirf bright color hai, glow nahi.

```js
const neon = new THREE.MeshStandardMaterial({
  color: 0x000000,
  emissive: new THREE.Color(0x00e5ff),
  emissiveIntensity: 3.0, // 1 se upar = bloom threshold cross karega
  roughness: 0.4,
});
```

Rules:
- Bloom threshold ~1 rakho, sirf emissive intensity > 1 wali cheezein glow karein — warna poora scene dhundhla glow karega.
- Emissive light **doosri surfaces ko roshan nahi karti** (ye real light nahi hai). Paas me ek matching `PointLight` rakho taaki glow ka effect ground/walls par bhi pade — lekin point lights mehngi hoti hain, gin ke rakho (mobile par total dynamic lights ≤ 3–4).

---

## 9. Particle Systems

Sparks, rain, snow, dust, stars, magic trails — `THREE.Points` ek draw call me hazaaron particles.

```js
const N = 3000;
const positions = new Float32Array(N * 3);
for (let i = 0; i < N; i++) {
  positions[i * 3]     = (Math.random() - 0.5) * 40;
  positions[i * 3 + 1] = Math.random() * 12;
  positions[i * 3 + 2] = (Math.random() - 0.5) * 40;
}
const pGeo = new THREE.BufferGeometry();
pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

const pMat = new THREE.PointsMaterial({
  color: 0xffd27d,
  size: 0.12,
  transparent: true,
  opacity: 0.9,
  blending: THREE.AdditiveBlending, // glow jaisa overlap
  depthWrite: false,                // sorting artifacts kam
});
const particles = new THREE.Points(pGeo, pMat);
scene.add(particles);

// loop me sasta animation: poora system ghumao / hilao
particles.rotation.y = t * 0.03;
```

**GPU particles (bade counts ke liye):** har particle ka data (seed, speed, offset) attribute me rakho aur position **vertex shader** me time se calculate karo — CPU par zero per-frame kaam, 100k+ particles bhi chalenge.

```glsl
// vertex shader ka core idea
attribute float aSeed;
uniform float uTime;
void main() {
  vec3 p = position;
  p.y = mod(p.y - uTime * (0.5 + aSeed), 12.0); // girti hui rain/snow, wrap-around
  p.x += sin(uTime + aSeed * 6.28) * 0.3;       // hawa me sway
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = 140.0 / -mv.z;                  // distance ke hisaab se size
  gl_Position = projectionMatrix * mv;
}
```

Rules:
- Soft round particle ke liye canvas-generated sprite texture ya shader me circular falloff — square points amateur lagte hain.
- `depthWrite: false` + additive blending glow ke liye; smoke/dust ke liye normal blending.
- CPU update sirf chhote counts (< ~2k) par; usse upar GPU shader.

---

## 10. Post-Processing

`EffectComposer` passes ki chain chalata hai: render → bloom → color grade → vignette → output.

```js
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));

const bloom = new UnrealBloomPass(
  new THREE.Vector2(innerWidth, innerHeight),
  0.55,  // strength — zyada = dhundhla sapna
  0.6,   // radius
  0.85   // threshold — sirf bright cheezein glow karein
);
composer.addPass(bloom);
composer.addPass(new OutputPass()); // tone mapping + sRGB, hamesha last
// loop me renderer.render ki jagah: composer.render();
```

### Color grading + vignette (ek custom pass me)

```js
const GradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uSaturation: { value: 1.12 },
    uVignette: { value: 0.32 },
  },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse;
    uniform float uSaturation;
    uniform float uVignette;
    varying vec2 vUv;
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      float lum = dot(c.rgb, vec3(0.299, 0.587, 0.114));
      c.rgb = mix(vec3(lum), c.rgb, uSaturation);       // saturation grade
      float d = distance(vUv, vec2(0.5));
      c.rgb *= smoothstep(0.85, 0.35, d * (1.0 + uVignette)); // vignette
      gl_FragColor = c;
    }`,
};
composer.addPass(new ShaderPass(GradeShader));
```

**LUT grading:** film-style look ke liye 3D LUT texture (`.cube` → `LUTCubeLoader` + `LutPass` addon) — ek hi pass me poora color look. Custom shader saturation/contrast se zyada powerful, lekin LUT banana external tool (Photoshop/DaVinci) se hota hai.

Rules:
- Har pass = full-screen render cost. Mobile par bloom half-resolution par rakho ya band karo; vignette/grade ek hi pass me merge karo.
- `OutputPass` hamesha last, warna colors double-converted (washed out) lagenge.
- Resize par `composer.setSize()` bhi call karo, sirf renderer ka nahi.

---

## 11. Performance Checklist

Ship karne se pehle har point tick karo:

- [ ] **FPS target:** desktop 60, mobile 30 minimum stable. `stats.js` ya `renderer.info` se measure karo, guess mat karo.
- [ ] **Pixel ratio cap:** `Math.min(devicePixelRatio, 2)` desktop, mobile par 1.5. Retina full-res + bloom = FPS killer.
- [ ] **Draw calls:** desktop < 500, mobile < 150. Repetition dikhe to `InstancedMesh`, static meshes ko merge karo (`BufferGeometryUtils.mergeGeometries`).
- [ ] **Texture size:** hero asset 2048, normal props 1024, chhoti cheezein 512. Ek 4096 texture = 64MB+ VRAM (mipmaps ke saath). KTX2/Basis compression web ke liye best.
- [ ] **Geometry budget:** mobile scene total ~100–300k triangles, desktop 1–2M aaram se. `renderer.info.render.triangles` check karo.
- [ ] **LOD (Level of Detail):** door ki cheezon ke low-poly version — `THREE.LOD` object ya distance par visibility toggle. Door wala tree 7-segment cone hai, paas wala detailed — kisi ko farak nahi padta.
- [ ] **Shadows:** ek shadow-casting light, tight camera bounds, mapSize mobile 1024 / desktop 2048. Zaroorat na ho to blob shadow.
- [ ] **Lights gin ke:** dynamic point/spot lights mobile par ≤ 3–4. Baaki emissive + baked/env lighting se kaam chalao.
- [ ] **Post-processing:** bloom sabse mehenga pass hai. Low-end device detect karke (`navigator.hardwareConcurrency`, FPS monitor) passes band karne ka fallback rakho.
- [ ] **Models compress karo:** GLB + Draco/Meshopt geometry compression, textures KTX2. 20MB model koi load nahi karega.
- [ ] **Dispose karo:** scene change/remove par geometry, material, texture `.dispose()` — warna GPU memory leak, tab crash.
- [ ] **Mobile test real device par:** desktop Chrome ka device toolbar GPU performance nahi batata. Asli phone par chalao, thermal throttling 2–3 minute baad aata hai.

### Quick quality tiers

```js
const isMobile = matchMedia('(pointer: coarse)').matches || innerWidth < 768;
renderer.setPixelRatio(Math.min(devicePixelRatio, isMobile ? 1.5 : 2));
sun.shadow.mapSize.setScalar(isMobile ? 1024 : 2048);
if (isMobile) bloom.enabled = false; // ya strength/resolution kam
```

---

## 12. Common Galtiyaan (jo sab karte hain)

1. Metalness 0.5 rakhna — real duniya me aadha-metal nahi hota. 0 ya 1.
2. Color map par `SRGBColorSpace` bhoolna — poora scene faded.
3. Hazaaron alag meshes — draw calls FPS kha jate hain, instancing use karo.
4. Shadow camera poore scene par — blocky shadows. Bounds tight karo.
5. Bloom threshold 0 — sab kuch glow, kuch bhi special nahi.
6. Frame-based animation (`rotation += 0.01`) — refresh rate ke hisaab se speed badalti hai. Delta use karo.
7. Bina env map ke PBR — metals kaale, scene flat.
8. Wan 2.2 / ComfyUI ko bina GPU ke local chalane ki koshish — clone/reference only, run GPU par.
