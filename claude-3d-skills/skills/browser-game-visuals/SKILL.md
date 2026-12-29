---
name: browser-game-visuals
description: "Browser game visual upgrades skill — procedural instancing, PBR textures, planar reflections, emissive bloom, volumetric lighting, cinematic color grading. Use jab browser/Three.js game ko realistic/AAA-looking banana ho, 'make it realistic' ki jagah specific techniques chahiye hon."
version: 1.0.0
---

# Browser Game Visuals — 6 Upgrades

Source reel: aiwith.zaka DhcLW3xBcgK (2026-12-26) — motorcycle browser game,
"make it realistic" mat bolo, specific rendering techniques naam lo.
10 prompts comment BIKE funnel ke peeche hain; ye skill un 6 techniques ka
apna implementation guide hai.

## 1. Procedural instancing
- Trees, rocks, grass, buildings, terrain cubes: `InstancedMesh` ek draw call.
- Per-instance color (`setColorAt`), random scale/rotation matrix me.
- 10k-100k instances aaram se; alag Mesh har object = FPS death.

## 2. PBR textures
- `MeshStandardMaterial` + roughness/metalness sahi values:
  plastic/wood/skin metalness 0, bare metal 1, roughness 0=mirror 1=matte.
- Procedural canvas textures (noise, bricks, grass speckle) bina download.
- Color map sRGB, data maps (roughness/normal) linear.
- Environment lighting: hemisphere ya RoomEnvironment PMREM for reflections.

## 3. Planar reflections
- Water/mirror floor: Three.js `Reflector` addon, textureWidth 512-1024
  (full res mehenga hai), tint overlay transparent plane upar.
- Sirf ek badi reflective surface rakho; har jagah reflector = double render.

## 4. Emissive bloom
- Emissive materials (neon, muzzle, windows, lava) + UnrealBloomPass
  EffectComposer me, threshold ~0.85, strength 0.35-0.6, radius 0.4.
- Composer chain end me OutputPass, warna colors dark/washed.
- Mobile par bloom optional toggle — sabse mehenga pass hai.

## 5. Volumetric lighting (fake, browser-friendly)
- Asli volumetrics mehenga; fake karo: fog + light shafts (transparent
  additive cones/planes sun direction me), dust particles hawa me,
  god-ray sprite sun ke paas.
- Fog color sky se match, density scene size ke hisaab se.

## 6. Cinematic color grading
- `renderer.toneMapping = ACESFilmicToneMapping`, exposure 1.0-1.2.
- Ek strong directional sun (warm) + hemisphere fill (cool) — contrast.
- Vignette CSS radial-gradient overlay ya shader pass; halka grain optional.
- Palette discipline: 8-12 colors, saturated accents sirf important cheezon par.

## Order of application
Instancing (perf) → PBR + light rig → shadows fit → reflection →
bloom → fog/shafts → grade. Har step ke baad FPS check; 60 desktop /
30 mobile budget. Visual upgrade jo FPS mare, wo downgrade hai.

## Voxel Strike me applied
Instanced terrain/trees, PBR standard materials, Reflector lake,
emissive windows/muzzle, fog + day cycle sun, ACES grade.
Bloom composer optional rakho performance ke liye.
