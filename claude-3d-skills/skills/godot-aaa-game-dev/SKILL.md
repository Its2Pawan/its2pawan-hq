---
name: godot-aaa-game-dev
description: "Godot AAA-style 3D game dev skill — 10 free open-source repos toolbox (Jolt, Terrain3D, Effekseer, Voxel Tools, Recast, Material Maker, ozz-animation, meshoptimizer, FastNoise, Wicked Engine), kab kya use kare, Godot me kya built-in hai. Use jab 3D game, Godot game, AAA game, game physics/terrain/effects/NPC navigation banana ho."
version: 1.0.0
---

# Godot AAA Game Dev — 10 Repos Toolbox

Source reels: lakeer.ai DgUIFs5oA45 (2026-11-28) + ricky_sigmaflowai
DgtnfX_i0nd (2026-12-08, same 10 repos + 5 bonus comment-GAME funnel ke peeche,
bonus naam public nahi) — "10 free GitHub repos,
Claude Code + Godot, AAA-looking 3D games", comment GAME funnel.
List public sources se verify ki (2026-12-27). Sach: repos AAA *systems*
dete hain, AAA game nahi — art, design, polish tumhara kaam hai.

## The 10

| # | Repo | Kaam | Godot me |
|---|------|------|----------|
| 1 | Wicked Engine — github.com/turanszkij/WickedEngine | Custom 3D engine (C++) | Alag engine, Godot ke saath nahi |
| 2 | Jolt Physics — github.com/jrouwe/JoltPhysics | Rigid-body physics, crash/fall/bounce | **Built-in** Godot 4.4+ (Project Settings > Physics > Jolt) |
| 3 | Effekseer — github.com/effekseer/Effekseer | Explosions, magic, hit effects editor | EffekseerForGodot4 plugin; pehle GPUParticles3D built-in try karo |
| 4 | Terrain3D — github.com/TokisanGames/Terrain3D | Bade sculpted landscapes, paint, foliage | AssetLib se addon install |
| 5 | Voxel Tools — github.com/Zylann/godot_voxel | Destructible/diggable voxel terrain | GDExtension zip addons/ me |
| 6 | Material Maker — github.com/RodZill4/material-maker | Procedural textures, 3D painting | Alag app (Godot-based), textures export |
| 7 | Recast Navigation — github.com/recastnavigation/recastnavigation | NPC navmesh pathfinding, crowd | **Built-in** (NavigationAgent3D/Region3D) |
| 8 | ozz-animation — github.com/guillaumeblanc/ozz-animation | Skeletal animation runtime/blending | Godot AnimationPlayer built-in kaafi hai pehle |
| 9 | meshoptimizer — github.com/zeux/meshoptimizer | Mesh compression/optimization, fast loading | **Built-in** glTF pipeline me |
| 10 | FastNoiseLite — github.com/Auburn/FastNoiseLite | Procedural terrain/texture noise | **Built-in** FastNoiseLite class Godot me |

## Beginner route (sahi order)

1. Godot 4 install, pehla 3D scene: ground, player controller, camera.
2. Jolt on karo (setting), crates gira kar physics test.
3. Terrain3D addon: ek pahadi map sculpt + paint.
   Ya Voxel Tools agar dig/destroy core mechanic hai — dono ek saath nahi.
4. NPC ke liye NavigationRegion3D bake + NavigationAgent3D.
5. Effects: GPUParticles3D pehle; designer effects chahiye to Effekseer.
6. Textures: Material Maker se PBR texture banao, import karo.
7. Procedural variation: FastNoiseLite heightmap/scatter.

## Rules

- Built-in cheez dobara install mat karo (Jolt, Recast, meshoptimizer,
  FastNoiseLite Godot ke andar hain).
- Ek mechanic, ek system: Terrain3D **ya** Voxel, dono nahi.
- "AAA-looking" ka matlab lighting + materials + post: WorldEnvironment
  (ACES tonemap, glow, fog, SSAO/SSR jahan support ho), PBR textures,
  ek strong directional sun + shadows. Repo list se zyada ye matter karta hai.
- Performance budget pehle: target FPS, draw calls, texture sizes.
  Meshoptimizer/LOD baad me, pehle playable.
- Har addon ka license check karo (upar wale zyadaatar MIT, Recast zlib) —
  commercial use allowed hai attribution ke saath jahan required.

## Is machine par state

- Godot installed nahi hai (2026-12-27 check). Game banana ho to pehle
  Godot headless/editor download karke version verify karo, phir project.
- Web game chahiye to Three.js route (animation-skill / game prompt) —
  Godot desktop/export ke liye hai.
