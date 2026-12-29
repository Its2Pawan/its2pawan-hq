---
name: humanoit-characters
description: "Humanoit 3D character creator skill — browser me body/face sculpt, strand hair, garment design, animation pose, rigged GLB/OBJ export. Use jab game/video ke liye realistic 3D character banana, character design, ya GLB character import karna ho."
version: 1.0.0
---

# Humanoit Characters

Source reel: buildwithneej DhTmRjDK71h (2026-12-23).
Repo: github.com/azakhary/humanoit (MIT code), site humanoit.dev,
local clone ~/workspace/tools/humanoit (2026-12-27).

## Kya hai
Browser 3D character editor (desktop Chrome/Edge): body + face sculpt
markers drag karke, strand-based hair grooming (comb/trim/paint streak),
garment flat pattern + cloth drape (Companion helper app Mac/Windows),
animation library pose freeze, rigged GLB / OBJ export, Unity/Unreal guide,
local MCP server agents ke liye.

## Use route
1. Quick: humanoit.dev desktop Chrome/Edge, New Project
   (pehli baar ~83MB character data download).
2. Local: Node 22.12+, clone repo, README ke setup steps,
   localhost:5848. Character data download se pehle Epic terms agree
   karna padta hai — Pawan khud agree kare, agent uske behalf par nahi.
3. Character banao: face markers → hair → clothes pattern → pose.
4. Export GLB (rigged) game ke liye, OBJ static ke liye.
5. Game me import: Three.js GLTFLoader, scale ~1.7m, AnimationMixer
   clips, materials check (engine me kuch rebuild pad sakta hai).

## License sach (important)
- Code + docs + 3 Soft Porcelain texture maps: MIT.
- Character models/data/artwork MIT me NAHI — Epic/MetaHuman terms.
  Export bechne/commercial game me daalne se pehle LICENSES.md padho.
  "Open source" matlab character automatically commercial-clear nahi.

## Game use rules
- Realistic GLB heavy hota hai: ek hero/NPC character theek,
  50 bots ke liye voxel/blocky rig hi rakho (FPS budget).
- Voxel Strike: bots blocky variety (skin tone, hair style/color,
  outfit colors, face expressions) Humanoit design language se;
  realistic character chahiye to alag character-select/preview scene.
- Export optimize: meshoptimizer/Draco, texture 1024 cap mobile ke liye.
