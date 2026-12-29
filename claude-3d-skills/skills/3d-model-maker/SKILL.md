---
name: 3d-model-maker
description: Full 3D model maker — detailed character/prop/vehicle modeling, texturing, rigging and full movement animation (walk, run, jump, attack, facial) in Blender, exported for games/web/video. Trigger - /3d-model, "3d model banao", character model, rig, animation, movement.
---

# 3D Model Maker — Full Detailing + Full Movement

Command: `/3d-model <kya banana hai>` — e.g. `/3d-model anime hero with sword, walk+attack animation, GLB export`

Goal: ek complete production model — sirf shape nahi, full detailing, materials, rig aur movement ke saath, render/export verified.

## Golden rules
- Pehle reference/brief fix karo: character type, style (realistic/anime/stylized/Minecraft), height, outfit, props, target (game/web/video/thumbnail), poly budget.
- Blockout → detail → retopo → UV → texture → rig → animate → export. Step skip mat karo.
- Har stage par screenshot/render check. Bina dekhe "done" mat bolo.
- Real assets pehle: humanoit-characters (realistic human), Minecraft rig (TheRig), pbr-resources (measured PBR + ambientCG CC0 textures), gamedev-resources (free assets, license check). AI lookalike last option.
- License har external asset ki check karo, hotlink kabhi nahi.

## Pipeline

### 1. Blockout (proportions)
- Humanoid: 7.5 heads realistic, 6 anime, 2 Minecraft-style. Mirror modifier ON, symmetry me kaam.
- Primitive shapes se silhouette fix karo — head, torso, pelvis, upper/lower arms, hands, thighs, shins, feet.
- T-pose ya A-pose (A-pose rigging ke liye better). Origin feet ke beech, ground Z=0.
- Props alag objects: weapon, armor pieces, hair, accessories — baad me parent/bone attach.

### 2. Full detailing
- Subdivision Surface (level 2 viewport / 3 render) + support loops har hard edge par, bevel modifier weighted normals ke saath.
- Sculpt mode: Dyntopo/remesh se muscle, face features, cloth folds, damage/scratches. Multiresolution sculpt → bake normal map low-poly par.
- Face: eyes (separate spheres + cornea), eyelids, brows, nose bridge, lips, ears, teeth/tongue agar mouth open animation chahiye.
- Hair: curves/particle hair ya sculpted hair cards (game ke liye cards + alpha texture).
- Cloth/armor: solidify thickness, seams, straps, buckles, emblems — chhoti details hi premium feel deti hain.
- Hands: fingers alag bones ke hisaab se, knuckle loops. Feet/shoes sole tread tak.
- Hard-surface (vehicle/weapon/robot): booleans + bevel, panel lines, bolts, vents, decals.

### 3. Retopology + UV
- Game model: quad flow joints par (shoulder, elbow, knee, hip loops), 15k-60k tris hero, 5k-15k NPC/mobile.
- UV unwrap: seams hidden jagah, texel density uniform, UDIM sirf film ke liye, game me 1-2 atlas 2K/4K.
- Bake: normal, AO, curvature, thickness — high-poly se low-poly par.

### 4. Materials / texturing
- PBR workflow: base color, roughness, metallic, normal, AO, emissive. Measured values pbr-resources se (physicallybased.info).
- Skin: subsurface scattering, roughness variation. Eyes: clearcoat. Metal armor: metallic 1, roughness map se scratches. Cloth: sheen.
- Texture paint ya procedural nodes (noise, voronoi, musgrave) wear/dirt ke liye. Vertex paint blend.
- Minecraft style: pixel texture 64x64 skin layout, nearest interpolation.

### 5. Rigging (movement ki neev)
- Rigify human metarig → generate rig, ya custom bones game export ke liye (root, hips, spine x3, neck, head, shoulder/arm/forearm/hand + fingers, thigh/shin/foot/toe).
- IK legs + FK/IK switch arms, pole targets sahi direction me.
- Weight painting: automatic weights → manual fix shoulders/hips/fingers. Gradient smooth, max 4 influences game ke liye.
- Shape keys: blink, smile, angry, mouth open (A/E/O), brow up/down — facial movement ke liye.
- Props bone-parent: weapon hand bone, shield forearm, cape cloth sim ya bone chain.

### 6. Full movement animation
Har character ke liye minimum set:
- Idle (breathing, weight shift, blink loop) 2-4s
- Walk cycle 1s loop, Run cycle 0.6s loop — contact, passing, up/down poses, arm swing opposite leg
- Jump (crouch → launch → air → land), Fall, Land recovery
- Attack combo x3 (anticipation → strike → follow-through), Block, Hit react, Death
- Special: power-up, dance, wave, sit, climb — brief ke hisaab se
Principles: anticipation, squash/stretch halka, arcs, overlapping action (hair/cape delay), ease in/out — linear interpolation kabhi nahi.
- Graph editor me curves smooth, loop first/last frame match.
- NLA editor me actions alag strips, naam clear: `idle`, `walk`, `run`, `jump`, `attack_1`...
- Root motion game ke liye alag export option, in-place web/video ke liye.
- Facial: shape keys keyframe dialogue ke saath, lip-sync visemes.
- Cloth/hair physics: cloth sim bake ya bone spring (game me dynamic bones).

### 7. Lighting + render check
- HDRI + 3-point light, rim light character ko background se alag kare.
- Cycles final render, Eevee fast preview. Turntable 360 video quality check ke liye.
- Wireframe + clay render topology proof ke liye.

### 8. Export
- Game/web: GLB (draco compression, animations included, Y-up). Unity/Unreal: FBX. Video: Alembic ya direct Blender scene.
- Scale real-world meters, apply transforms, triangulate sirf export par.
- Verify: export file dobara import karke model + har animation play check. File size report.

## Blender headless automation
```bash
blender --background --python scripts/build_model.py -- --name hero --style anime --export glb
blender --background scene.blend --render-output //render/ --render-anim
```
Python (bpy) se: primitives, modifiers, materials, armature, keyframes — sab scriptable. Script `scripts/` me rakho, parameters upar, hardcode kam.

## Quality checklist (done bolne se pehle)
- [ ] Silhouette reference se match, proportions sahi
- [ ] Detailing: face, hands, outfit seams, props — close-up render check
- [ ] No ngons visible shading error, normals sahi, smooth shading
- [ ] UV no stretch, textures crisp, PBR values realistic
- [ ] Rig: har joint bend test, weight paint no tearing
- [ ] Har animation loop smooth, feet slide nahi, ground contact sahi
- [ ] Export file re-import verified, size + poly count report
- [ ] Screenshot/render user ko dikhaya, verdict pending = draft

## Related skills
humanoit-characters, 3d-video-maker, animation-skill, pbr-resources, create-game-assets, threejs-gltf-loading, godot-3d-essentials, browser-game-visuals, gamedev-resources
