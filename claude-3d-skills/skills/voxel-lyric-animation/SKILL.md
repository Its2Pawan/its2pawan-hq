---
name: voxel-lyric-animation
description: "3D voxel lyric animation skill — blocky Minecraft-style characters, voxel world, Hindi/any lyrics as 3D text in scene, music-synced camera cuts, vertical reel render. Use jab voxel lyric video, 3D lyric animation, blocky character song video, ya sketch-to-animation reel banana ho."
version: 1.0.0
---

# Voxel Lyric Animation

Source reel: motionkit.visuals DhaplNFSAme (2026-12-26) — paid guide,
comment "SKILL" funnel. Ye skill usi concept ka clean-room version hai:
koi paid content copy nahi, sirf technique jo reel me dikhi.

Reel me dikha: prompt "Make a 3D voxel lyric animation", BEFORE sketch,
AFTER finished reel 1080x1920, voxel world + rig, 3D Hindi lyrics,
music + camera. Blocky couple, village, bicycle, hanging cage, night hill,
stars se bane lyric words.

## Pipeline (har step ek job)

1. **Lyrics beats** — song ko lines me todo, har line ka start/end time
   (Whisper/faster-whisper se timestamps, ya manual). Har line = ek scene beat.
   Copyright: user ka apna/licensed song hi use karo; lyrics text short
   phrases me scene me dikhana theek, pura gaana text dump mat karo.
2. **Scene list** — har line ke liye ek visual metaphor: nest, tree, street,
   ghar, hill, stars. Ek line, ek location, ek action. Zyada scene = confusion.
3. **Voxel world** — Three.js InstancedMesh boxes (1 unit cube), palette
   limited (8-12 colors). Ground, trees, houses, props sab cubes se.
   Greedy meshing ya instancing bina FPS marega — instancing default.
4. **Characters** — blocky rig: head/torso/arm/leg boxes, pivot groups
   (shoulder, hip, neck). Walk cycle = sin swing arms/legs opposite phase,
   bob 0.05. Expression = face texture swap (canvas texture, eyes/mouth).
5. **3D lyric text** — text ko scene ke andar rakho, overlay caption nahi:
   - Sign board / wall par canvas texture (Hindi Devanagari font render)
   - Stars/particles se word shape (points sampled from text canvas)
   - Floating extruded letters (simple box-letter ya TextGeometry + font)
   Word beat par pop-in: scale 0.8→1.05→1, easeOutBack, 0.25s.
6. **Camera** — har beat ek shot: wide establish → push-in → orbit 30° →
   close. Cut lyric line ke start par, music beat par. Camera kabhi static
   3s se zyada nahi.
7. **Music sync** — beat times pehle nikalo (librosa/onset ya manual tap).
   Cuts, pop-ins, character steps beat grid par snap karo.
8. **Light** — ek warm directional (sun/moon), hemisphere fill, fog halka.
   Night scene: dark blue bg + emissive stars + warm point light character par.
9. **Render** — deterministic `setTime(t)`: har frame time se pose/camera/
   text compute. Playwright frames 1080x1920 (reel) ya 1920x1080,
   FFmpeg encode H.264 + AAC, ffprobe verify duration/fps/resolution.
10. **Verify** — 3 frames visually check (start/mid/end): text readable hai?
    character ground par hai (float nahi)? camera subject ko cut to nahi kar raha?

## Rules

- Original characters/design; Minecraft assets/textures copy mat karo,
  blocky style generic hai, assets apne banao.
- Text readable size: reel par lyric word screen width ka kam se kam 40%.
- Ek scene me max 1 lyric phrase; do lines ek saath = unreadable.
- Sketch-first workflow: pehle greybox (plain cubes, no color) timing lock,
  phir color/detail. Reel ka BEFORE/AFTER yahi dikhata hai.
- No static image/Ken Burns — character ya camera hamesha move kare.

## Local tools (verified is machine par)

- Three.js + Playwright frame render (3d-video-maker skill wala route)
- FFmpeg 9.1 encode, ffprobe verify
- faster-whisper lyric timestamps ke liye
- Bob (~/workspace/tools/bob) voxel-ish props GLB ke liye optional

## Templates

- `templates/scene-plan.md` — lyrics beat → scene table format
- `references/voxel-techniques.md` — instancing, text-in-scene, rig notes
