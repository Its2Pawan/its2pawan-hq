# 3D Animation — 8 Technical Keywords

## Pehle Principle Samjho

Prompt me **"sundar banao / be creative / no mistakes / make it amazing"** likhne se kuch nahi hota. AI ko ye words measure nahi hote — uske liye "sundar" ka koi number, koi technique, koi setting nahi hai.

Jo kaam karta hai wo hai **technical keywords** — wo exact naam jo 3D graphics ki duniya me saalon se use ho rahe hain. Jab tum `PBR materials with roughness 0.35` likhte ho, to model ko pata hai kaunsa shader, kaunsi value, kaisa look. Jab tum sirf "realistic sundar" likhte ho, to wo guess karta hai — aur guess har baar alag hota hai.

**Rule yaad rakho:**

> Vague adjective = random result. Technical keyword + value = repeatable result.

Is file ke 8 keywords wahi hain jo ek plain, flat, "AI jaisa" 3D scene ko professional look me badal dete hain. Har keyword ke saath copy-paste ready prompt phrase diya hai — seedha uthao, apne scene ke hisaab se value badlo, use karo.

---

## 1. Procedural Modeling

### Kya hai
Model ko haath se ek-ek polygon banane ke bajaye **code / rules se generate karna**. Jaise: "100 buildings, har ek ki height random 10–40m, width random, window grid har floor par" — ek rule likho, poori city ban jati hai. Terrain, trees, rocks, buildings, clouds — sab procedural ban sakte hain.

### Kab use kare
- Jab ek hi type ki bahut saari cheezein chahiye (city, forest, mountains, stars)
- Jab har baar thoda alag variation chahiye bina manual kaam ke
- Jab scene bada hai aur manual modeling me din lag jayenge

### Prompt me exact phrase
```text
Procedurally generate the environment using seeded random rules:
terrain from layered simplex noise (octaves: 5, lacunarity: 2.0),
120 low-poly trees with randomized scale (0.8–1.4) and rotation,
buildings as extruded boxes with height variation 8–35 units.
Use a fixed seed (42) so the layout is reproducible.
```

### Implementation note
- **Three.js:** `BufferGeometry` + noise function (simplex-noise npm package), ya `THREE.Shape` + `ExtrudeGeometry` buildings ke liye. Seed ke liye apna chhota seeded RNG likho (`mulberry32`), `Math.random()` mat use karo warna har reload par scene badal jayega.
- **Blender:** Geometry Nodes — yahi procedural modeling ka ghar hai. `Distribute Points on Faces` + `Instance on Points` se forest/city.
- **Manim:** 3D surface ke liye `Surface` with parametric function — wahi procedural soch hai, math se shape.

### Common galti
Seed fix na karna. Phir har render/reload par layout alag, camera framing toot jati hai, aur "kal wala scene" wapas nahi milta. Dusri galti: variation itna zyada ki scene messy lage — range hamesha tight rakho (scale 0.8–1.4 theek hai, 0.2–3.0 nahi).

---

## 2. PBR Materials

### Kya hai
**Physically Based Rendering** — material aise define karo jaise asli duniya me light behave karti hai. Teen main values: **base color** (rang), **roughness** (0 = mirror jaisa smooth, 1 = bilkul matte), **metalness** (0 = plastic/lakdi, 1 = metal). In teen numbers se hi cheez "asli" lagne lagti hai.

### Kab use kare
- Har 3D scene me, hamesha. Ye default hona chahiye, option nahi.
- Khaas taur par jab metal, glass, geeli surface, ya koi bhi "realistic" cheez chahiye.

### Prompt me exact phrase
```text
Use PBR materials throughout (MeshStandardMaterial):
brushed metal — color #8a8f98, metalness 0.9, roughness 0.35;
matte plastic — color #22252b, metalness 0.0, roughness 0.85;
wet ground — color #1a1d22, metalness 0.0, roughness 0.25.
Add an environment map for realistic reflections.
```

### Implementation note
- **Three.js:** `MeshStandardMaterial` (ya `MeshPhysicalMaterial` glass/clearcoat ke liye). Environment map ke bina metal kaala dikhega — `RoomEnvironment` ya HDRI `PMREMGenerator` se lagao. Ye step miss karna sabse common wajah hai "metal kala kyu hai" ki.
- **Blender:** Principled BSDF node — wahi PBR hai, bas naam alag. Roughness/Metallic sliders wahi kaam karte hain.
- **Remotion / GSAP:** Ye 2D/DOM tools hain, PBR inme nahi hota. Remotion me 3D chahiye to `@remotion/three` (React Three Fiber) use karo, phir wahi Three.js PBR rules lagenge.

### Common galti
Metalness 1 + roughness 0 + environment map nahi = kaala mirror, kuch dikhega hi nahi. Aur dusri: har cheez ko roughness 0.5 de dena — phir sab ek jaisa plastic lagta hai. Contrast rakho: kuch matte (0.8+), kuch glossy (0.2–0.4).

---

## 3. Instancing

### Kya hai
Ek hi geometry ko **hazaaron baar copy karke draw karna, lekin GPU ko ek hi draw call me**. 10,000 ped alag-alag mesh = 10,000 draw calls = slideshow. Wahi 10,000 ped instanced = 1 draw call = smooth 60fps. Har copy ki position/scale/rotation alag ho sakti hai.

### Kab use kare
- Jab same cheez 100+ baar repeat ho: trees, grass, stars, rain, crowd, buildings, particles, bricks
- Jab scene slow ho raha ho aur objects ki count zyada ho

### Prompt me exact phrase
```text
Use GPU instancing (InstancedMesh) for all repeated objects:
5,000 grass blades, 800 trees, 2,000 stars — one draw call each.
Per-instance random scale and rotation via instance matrix.
Do not create individual meshes for repeated geometry.
```

### Implementation note
- **Three.js:** `THREE.InstancedMesh(geometry, material, count)`, phir loop me `setMatrixAt(i, matrix)` aur end me `instanceMatrix.needsUpdate = true`. Per-instance color chahiye to `setColorAt`.
- **Blender:** Geometry Nodes me `Instance on Points`, ya collection instancing (`Alt+D` linked duplicate render-time par instancing jaisa hi behave karta hai).
- **GSAP:** Instancing se direct sambandh nahi — GSAP animation timing ke liye hai. Haan, instanced objects ko animate karna ho to matrix update GSAP ke `onUpdate` me karo, lekin hazaaron matrices har frame CPU par update karna mehenga padta hai; shader-based animation behtar hai.

### Common galti
Instancing use karke bhi har instance ko alag se animate karne ki koshish CPU loop me — performance wapas gir jati hai. Dusri galti: `frustumCulled` default true rehne dena jab instances poore scene me faile hon — poora group galat time par gayab ho sakta hai, `mesh.frustumCulled = false` set karo.

---

## 4. Shadow Mapping

### Kya hai
Light ki nazar se scene render karke ek depth map banana, phir usse decide karna ki kaunsi jagah shadow me hai. Bina shadow ke objects hawa me tairte hue lagte hain — ground se "chipke" nahi lagte. Shadow hi depth aur weight ka ehsaas deta hai.

### Kab use kare
- Har scene me jahan directional light (suraj) ya spotlight hai
- Khaas taur par jab objects ground par rakhe hon — contact shadow ke bina sab float karega

### Prompt me exact phrase
```text
Enable soft shadow mapping (PCFSoftShadowMap), shadow map size 2048.
Directional light casts shadows; camera bounds fitted tightly
to the scene (±30 units), bias -0.0005, normalBias 0.02.
All meshes castShadow and receiveShadow where appropriate.
```

### Implementation note
- **Three.js:** `renderer.shadowMap.enabled = true`, `renderer.shadowMap.type = THREE.PCFSoftShadowMap`. Light par `castShadow = true`, har mesh par `castShadow`/`receiveShadow`. Shadow camera bounds scene ke size ke hisaab se tight rakho — bounds jitne bade, shadow utna blurry/pixelated.
- **Blender:** Cycles me shadows automatic aur physically sahi hain; Eevee me light settings me shadow + contact shadow on karo, cube size 2048.
- **Manim:** Real shadow mapping nahi hai; depth ke liye shading/opacity se kaam chalao, ya fake blob shadow (ellipse, low opacity) object ke neeche rakho.

### Common galti
Shadow acne — surface par ajeeb si striped patterns. Fix: `bias` aur `normalBias` tune karo (upar wali values starting point hain). Dusri galti: shadow map 512 par chhod dena aur phir "shadow blurry hai" bolna — 2048 minimum rakho hero scenes ke liye, lekin mobile par 1024 se upar mat jao performance ke liye.

---

## 5. Water Shader

### Kya hai
Paani ko sirf neela transparent plane na rakhke **custom shader** se banana — waves (vertex displacement), reflection, refraction, fresnel effect (angle se dekho to zyada reflective), aur kinare par foam. Yahi ek cheez poore scene ko "premium" bana sakti hai.

### Kab use kare
- Ocean, lake, river, pool, baarish ke puddle — jahan bhi paani hero element hai
- Jab scene ko cinematic/realistic feel chahiye

### Prompt me exact phrase
```text
Custom water shader: Gerstner waves (3 wave components) for vertex
displacement, fresnel-based reflection mixing deep color #0b3d5c
and sky reflection, specular sun glints (shininess 200),
depth-based foam at shorelines, transparent edges.
Animate wave phase with time uniform.
```

### Implementation note
- **Three.js:** Ready-made chahiye to `three/examples/jsm/objects/Water.js` (reflection wala ocean). Custom chahiye to `ShaderMaterial` — vertex shader me sine/Gerstner waves, fragment me fresnel: `pow(1.0 - dot(viewDir, normal), 3.0)`. Normal perturbation ke liye scrolling normal map sabse sasta aur accha result deta hai.
- **Blender:** Principled BSDF — transmission 1, roughness 0.05, IOR 1.33, upar se noise texture bump/normal ke liye. Ocean modifier waves ke liye.
- **Remotion:** `@remotion/three` ke andar wahi Three.js shader chalega; time uniform ko frame number se drive karo (`useCurrentFrame() / fps`), `performance.now()` se nahi — warna render deterministic nahi rahega.

### Common galti
Sirf transparent neela plane + opacity 0.6 = "paani" nahi, neela plastic lagta hai. Fresnel aur moving normals hi paani ko paani banate hain. Dusri galti: waves ka amplitude itna zyada ki paani jelly jaisa lage — chhota amplitude, zyada frequency, yahi realistic hai.

---

## 6. Emissive Lighting

### Kya hai
Material khud **light emit karta hua dikhe** — neon sign, glowing sword, lava, screen, bulb. Emissive color + intensity set karte ho, aur bloom (keyword 8) ke saath wo asal me chamakta hai. Note: emissive material aas-paas ki cheezon ko roshan nahi karta (wo kaam asli light ka hai), sirf khud bright dikhta hai.

### Kab use kare
- Neon/cyberpunk scenes, sci-fi UI, magic effects, lava, glowing eyes
- Jab scene dark hai aur ek focal point chahiye jo aankh kheenche

### Prompt me exact phrase
```text
Emissive materials for all light sources: neon tubes emissive
#00e5ff with emissiveIntensity 3.0, warning lights #ff3355
intensity 2.5. Pair each major emissive surface with a matching
PointLight (same color, low intensity) so surroundings catch the glow.
```

### Implementation note
- **Three.js:** `MeshStandardMaterial` me `emissive` + `emissiveIntensity`. Intensity 1 se upar (2–4) rakho taaki bloom threshold cross ho. Saath me ek `PointLight` same color ka lagao warna glow sirf surface par rahega, deewaar par nahi padega.
- **Blender:** Principled BSDF me Emission color + strength (2–10). Cycles me emissive surface asal me light bhi deti hai — wahan alag light ki zaroorat kam padti hai.
- **GSAP:** Emissive intensity ko GSAP se pulse/flicker animate karo — neon flicker effect ke liye `gsap.to(material, { emissiveIntensity: 0.4, duration: 0.05, repeat: -1, yoyo: true, repeatDelay: random })` jaisa pattern.

### Common galti
Emissive laga diya lekin bloom nahi — phir wo bas ek bright rang hai, glow nahi. Emissive + bloom hamesha jodi me aate hain. Dusri galti: poore scene me sab kuch emissive kar dena — jab sab chamakta hai, to kuch bhi nahi chamakta. Ek-do hero glow rakho, baaki dark.

---

## 7. Particle Systems

### Kya hai
Hazaaron chhote points/sprites jo milke ek effect banate hain — baarish, barf, aag ki chingari, dhuaan, magic dust, explosion, stars. Har particle ki position, velocity, life, size, color hota hai; system unhe spawn, update aur kill karta rehta hai.

### Kab use kare
- Weather (rain/snow), fire/smoke, magic/sparkle, explosion, confetti, floating dust
- Jab scene "zinda" feel karwana ho — hawa me udti dust hi khaali scene ko atmosphere deti hai

### Prompt me exact phrase
```text
GPU particle system, 3,000 particles: soft circular sprite texture,
additive blending, size attenuation on, per-particle lifetime 2–4s,
upward velocity with slight turbulence, color fade from #ffd27d
to transparent over lifetime. Recycle dead particles, no allocation per frame.
```

### Implementation note
- **Three.js:** `THREE.Points` + `PointsMaterial` basic ke liye; serious control chahiye to custom `ShaderMaterial` jahan position time se calculate ho (GPU par, CPU loop nahi). Soft round sprite ke liye canvas se radial-gradient texture banao — square points sabse bada "amateur" signal hain.
- **Blender:** Particle System (hair/emitter) ya Geometry Nodes simulation. Render ke liye theek, real-time ke liye nahi.
- **Manim:** Particles ke liye `Dot` objects ka `VGroup` + updater — lekin count 200–500 se upar mat le jao, Manim CPU render hai, slow ho jayega.
- **GSAP:** DOM/CSS particles (confetti type) ke liye GSAP accha hai, lekin 500+ DOM elements = jank. Zyada count ho to canvas/WebGL par jao.

### Common galti
Square points bina texture ke, aur additive blending bhool jana — phir "magic dust" ki jagah safed chaukor dabbe udte dikhte hain. Dusri galti: har frame naye objects/array allocate karna — garbage collection se frame drops aate hain. Pool banao, recycle karo.

---

## 8. Post Processing (Bloom + Color Grading)

### Kya hai
Scene render hone ke **baad** poori image par effects lagana — jaise photo editing, lekin har frame par. **Bloom:** bright hisse glow karte hain, roshni failti hui lagti hai. **Color grading:** poori image ke rang/mood ko tune karna — teal-orange cinematic look, contrast, saturation, vignette. Yahi wo final polish hai jo "render" ko "film still" banata hai.

### Kab use kare
- Har final output me — ye finishing step hai, optional nahi
- Bloom khaas taur par jab emissive/neon/sun glints hon
- Color grading jab mood chahiye: cinematic, retro, cyberpunk, warm sunset

### Prompt me exact phrase
```text
Post-processing chain: UnrealBloomPass (strength 0.55, radius 0.6,
threshold 0.85), then color grading — slight teal shadows /
warm highlights split-tone, contrast +12%, saturation +8%,
subtle vignette (0.25). Output in sRGB, ACES filmic tone mapping,
exposure 1.1.
```

### Implementation note
- **Three.js:** `EffectComposer` + `RenderPass` + `UnrealBloomPass` + `OutputPass` (`three/examples/jsm/postprocessing/`). Tone mapping: `renderer.toneMapping = THREE.ACESFilmicToneMapping`. Bloom threshold 0.8+ rakho taaki sirf sach me bright cheezein (emissive intensity 2+) glow karein, poora scene nahi.
- **Blender:** Compositor nodes — Glare node (bloom ke liye, type: Fog Glow) + Color Balance / Hue-Saturation nodes grading ke liye. View transform "Filmic" ya "AgX" rakho.
- **Remotion:** CSS filters (`filter: contrast() saturate()`) basic grading de dete hain; bloom ke liye `@remotion/three` ke andar Three.js composer hi sahi raasta hai. Vignette ke liye radial-gradient overlay div sabse sasta trick hai.

### Common galti
Bloom strength 1.5+ aur threshold 0 — poora scene dhundhla sapna ban jata hai, text padhna mushkil. Bloom masala hai, main dish nahi: strength 0.4–0.7, threshold 0.85. Dusri galti: color grading se pehle hi materials ke rang "theek" karne me ghante lagana — pehle neutral rakho, mood aakhir me grading se do.

---

## Sab Ek Saath — Master Prompt Template

Jab poora scene ek prompt me maangna ho, to keywords ko jod do. Copy karo, values apne scene se badlo:

```text
Build a 3D scene with:
- Procedural environment (seeded, seed 42): noise terrain,
  instanced trees/rocks with randomized scale and rotation
- PBR materials (MeshStandardMaterial) + environment map;
  metalness/roughness contrast between surfaces
- GPU instancing (InstancedMesh) for every repeated object,
  one draw call per type
- Soft shadow mapping (PCFSoft, 2048 map, tight shadow camera,
  bias -0.0005, normalBias 0.02)
- Custom water shader: Gerstner waves, fresnel reflection,
  sun glints, shoreline foam
- Emissive accents (intensity 2.5–3.5) paired with matching
  point lights for local glow
- GPU particles (additive blending, soft sprite, recycled pool)
  for atmosphere
- Post processing: UnrealBloomPass (strength 0.55, threshold 0.85),
  ACES tone mapping, teal-orange color grade, subtle vignette
Target: 60fps, no per-frame allocations, deterministic seed.
```

## Quick Reference Table

| # | Keyword | Ek line me | Prompt ki jaan (value) |
|---|---------|-----------|------------------------|
| 1 | Procedural modeling | Rules se scene generate | seeded + ranges |
| 2 | PBR materials | Asli light behavior wale material | metalness / roughness |
| 3 | Instancing | Hazaaron copies, 1 draw call | InstancedMesh + count |
| 4 | Shadow mapping | Depth aur weight ka ehsaas | PCFSoft, 2048, bias |
| 5 | Water shader | Waves + fresnel + foam | Gerstner + fresnel |
| 6 | Emissive lighting | Khud chamakne wali surface | emissiveIntensity 2–4 |
| 7 | Particle systems | Hazaaron points = ek effect | additive + soft sprite |
| 8 | Post processing | Bloom + color grade polish | threshold 0.85, ACES |

**Aakhri baat:** Keyword likhna hi kaafi nahi — uske saath **value** likho. "Bloom lagao" vague hai; "UnrealBloomPass, strength 0.55, threshold 0.85" technical hai. Value hi wo cheez hai jo result ko repeatable banati hai.
