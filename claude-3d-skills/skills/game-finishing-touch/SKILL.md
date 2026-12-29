---
name: game-finishing-touch
description: "Game finishing touch skill — vague 'make it scary/realistic' ki jagah exact graphics/AI technique words: L-systems, parallax occlusion mapping, skeletal animation, marching cubes, behavior trees + polish checklist. Use jab game ko final polish/finishing touch dena ho."
version: 1.0.0
---

# Game Finishing Touch

Source reel: ali.builds.things DhcIL_nzf7C (2026-12-26).
Lesson: "make it scary" AI ko kuch nahi batata; exact technique
words batate hain kya build karna hai. 12 prompts comment funnel
ke peeche hain — ye skill public caption techniques ka clean-room version hai.

## Technique words (naam lo, implement karo)
1. **L-systems** — procedural branching: trees, jungle, vines, coral.
   Rule-based growth, seed se deterministic.
2. **Parallax occlusion mapping** — flat surface par depth illusion:
   mud ruts, brick, stone cracks bina extra geometry.
   Browser sasta version: normal map + height-based darkening.
3. **Skeletal animation** — bones/joints walk-run-attack cycles,
   IK feet, blend transitions. Blocky rig me jointed limbs + phase math.
4. **Marching cubes** — scalar field se smooth cave/terrain carve,
   destructible smooth rock. Voxel game me cave pockets + smooth hills.
5. **Behavior trees** — enemy AI: patrol → see player → chase →
   attack → flee low HP. Selector/sequence nodes, blackboard.
6. Saath wale finishing words: instancing, PBR, planar reflection,
   emissive bloom, volumetric fog, ACES grade (browser-game-visuals).

## Finishing checklist (har game end me)
- Menu → play → death → respawn flow bina error
- Sound: SFX + music + mute, subtitles voice lines par
- Juice: hitmarker, screenshake, hit-stop, particles, kill feed
- HUD: HP/ammo/score/minimap, mobile controls, landscape fullscreen
- Performance: FPS counter, quality toggle, auto-degrade low FPS par
- Save progress, share button, credit line
- Playtest: 2 minute khud khelo jaisa flow verify, console errors zero
