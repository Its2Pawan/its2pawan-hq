---
name: 3d-game-libraries
description: 3D game development libraries and tools reference (Pawan list 2026-12-28) — which library for which job, feasible stack for web portfolio/background worlds vs full games, and honest limits (heavy, paid, native tools that do not run in this VM). Use before choosing a 3D stack or claiming a library is used.
---

# 3D Game Libraries & Tools — kab kaunsi

Pawan ki list (2026-12-28) ka curated reference. **Rule: ek page/game me sab load karna trash performance hai.** Ek renderer chuno, baaki sirf zarurat par. Jo use nahi hua, claim mat karo.

## Feasible stack — web portfolio / background world (PHP/static page)
Ye subset asal me chalta hai, vendored/local, CDN hotlink bina:
- **Three.js** (vendored module) + **WebGL2** renderer, `antialias:true`, pixelRatio cap (mobile ≤1.5)
- **GLSL** custom ShaderMaterial: sky gradient+stars+aurora, water fresnel/ripple, fog
- **simplex-noise style FBM** heightmap terrain (clean-room noise code page me)
- **InstancedMesh** trees/rocks/grass tufts — ek draw call per type
- **ambientCG / Poly Haven CC0** PBR textures (color+normal), embedded/local, hotlink nahi
- **PMREM environment** procedural gradient scene se (HDRI-look; asal HDRI file nahi to claim "HDRI-look")
- **ACES tone mapping + emissive sprite glow (bloom-look)**, VSM/PCF soft shadows
- **LOD** detail groups distance/scroll act par toggle, adaptive pixelRatio FPS girne par
- **GSAP-look easing** apna easing code (GSAP vendored nahi to "GSAP" claim nahi, "GSAP-look easing" bolo)
- Fixed full-page canvas background world, content overlay translucent, contrast safe

## Full browser game stack (jab asal game bane)
- Renderer: Three.js **ya** Babylon.js **ya** PlayCanvas — ek hi. React app ho to React Three Fiber + drei + Zustand; Svelte ho to Threlte; WebXR/HTML-first ho to A-Frame; tiny custom ho to OGL.
- Physics: **Rapier.js** (WASM, fast, default choice) / cannon-es (halka JS) / Ammo.js (Bullet port, heavy) / Jolt (WASM) / Oimo.js (purana, avoid naye me).
- Models: glTF/GLB + Draco/meshoptimizer compression, KTX2/Basis textures, SkeletonUtils animation retarget, FBXLoader sirf legacy.
- Terrain: simplex-noise/FastNoiseLite FBM, heightmap, three-mesh-bvh raycast/collision, geotiff sirf real geo data par, Terra.js niche.
- Post: postprocessing / @pmndrs/postprocessing (Bloom, SSAO/GTAO, SMAA, TAA) — sirf desktop/high-end, mobile par off ya bloom-look fake.
- Performance: InstancedMesh, LOD, Octree, Web Workers + Comlink, SharedArrayBuffer (COOP/COEP headers chahiye), Vite build.
- Audio: Howler.js (SFX) / Tone.js (music synth) / Web Audio API / Three.js Audio (positional). Autoplay policy: user gesture ke baad hi.
- UI: TypeScript + React + Vite + Tailwind, GSAP/Framer Motion animation, Leva/lil-gui sirf dev tuning (production me hatao), troika-three-text 3D text.

## Heavy / paid / native — yahan run NAHI hote (sach)
- **Blender** — desktop DCC, is VM me GPU/Blender run nahi hota; model banana ho to procedural code ya ready GLB asset. Fake Blender claim kabhi nahi.
- **Substance 3D** — paid Adobe suite, yahan nahi. Alternative: ambientCG/Poly Haven CC0 + canvas textures.
- **Mixamo** — Adobe account web service, animation download manual; license check karke GLB/FBX asset ke roop me hi use.
- **MaterialX** — interchange standard, browser runtime nahi.
- **WebGPU / WGSL / WebGPURenderer** — support abhi partial (khaas kar mobile Safari/Android purane); production portfolio me WebGL2 safe default, WebGPU sirf feature-detect + fallback ke saath experiment.
- **HDRI Haven / Poly Haven HDRI** — asal .hdr file badi hoti hai; mobile page par PMREM procedural env halka padta hai.

## Library-by-library (Pawan list)
### 3D Rendering
Three.js (default web 3D) · Babylon.js (full engine, inspector/physics built-in) · PlayCanvas (editor+engine, hosted) · A-Frame (WebXR, HTML entities) · OGL (minimal WebGL) · Threlte (Svelte) · React Three Fiber (React)
### Graphics & Shaders
WebGPU (naya API, partial support) · WebGL 2 (safe default) · GLSL (WebGL shaders) · WGSL (WebGPU shaders) · postprocessing / @pmndrs/postprocessing (effects pipeline) · drei (R3F helpers) · troika-three-text (SDF 3D text)
### Physics
Rapier.js (WASM, best default) · cannon-es · Ammo.js · Oimo.js · Jolt Physics
### Textures & Materials
Substance 3D (paid, native) · MaterialX (standard) · glTF (model format) · KTX2 / Basis Universal (GPU compressed textures) · Poly Haven / ambientCG (CC0 assets) · Three.js TextureLoader
### 3D Models & Animation
Blender (native DCC) · glTF Transform (optimize CLI) · three-gltf-loader · Mixamo (animations, account) · meshoptimizer / Draco (compression) · FBXLoader · SkeletonUtils
### Terrain & Environment
Terra.js · geotiff.js · three-mesh-bvh · simplex-noise · FastNoiseLite · heightmap terrain · HDRI Haven (ab Poly Haven)
### Lighting & Effects
WebGLRenderer · WebGPURenderer · RGBELoader (HDRI) · SSAO / GTAO (ambient occlusion) · Bloom · SMAA / TAA (anti-aliasing) · VSM Shadows
### World & Performance
three-mesh-bvh · Comlink · Web Workers · SharedArrayBuffer · LOD systems · InstancedMesh · Octree · Vite
### Audio
Howler.js · Tone.js · Web Audio API · Three.js Audio
### UI & Development
TypeScript · React · Vite · Zustand · Leva · lil-gui · Tailwind CSS · GSAP · Framer Motion

## Quality gate
Mobile screenshot verdict final. FPS/pixelRatio cap, reduced-motion, WebGL fail par content visible, zero horizontal scroll, texture/model license likho, jo library code me nahi hai uska naam UI/README me claim mat karo.
