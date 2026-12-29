# Animation Skill — Prompt Templates

> Practical copy-paste templates for writing animation / 3D scene prompts.
> Weak prompt = vague result. Keyword prompt = controlled, production-ready result.
> Har scene ke liye pehle Master Template bharo, phir 8 Keywords Checklist tick karo, phir final prompt copy-paste karo.

---

## 1. Master Prompt Template

### 1.1 Blank Template (copy-paste and fill)

```text
Create a [STYLE: 3D animation / 2D motion graphics / voxel / anime / cinematic render]
scene of [SCENE DESCRIPTION: subject + place + main action, 1-2 lines].

Visual build:
- Procedural modeling: [what is generated procedurally — buildings, terrain, trees, crowd, props]
- PBR materials: [surfaces + roughness/metalness feel — wet stone, rough wood, glossy metal, matte cloth]
- Instancing: [repeated objects — lamps, trees, bricks, particles, blocks, crowd instances]
- Shadow mapping: [shadow quality + direction — soft long shadows, sharp contact shadows, PCF soft shadows]
- Water shader: [water type if present — river reflections, ripples, foam, refraction / N/A if no water]
- Emissive lighting: [glowing sources — lamps, windows, neon, fireflies, lava, screens]
- Particle systems: [particles — dust, fog, sparks, rain, petals, smoke, embers]
- Post processing: bloom + color grading — [bloom strength + grade: warm golden, teal-orange, desaturated horror, vibrant]

Camera:
- Angle: [wide establishing / low angle / eye-level / top-down / close-up / over-the-shoulder]
- Movement: [static / slow dolly-in / orbit / crane up / tracking shot / handheld shake / pan]

Lighting & Time of Day:
- Time: [sunrise / golden hour / noon / dusk / night / 03:00 AM]
- Light source: [sun, moon, lamps, neon, single practical light]
- Mood: [peaceful / epic / suspense / horror / cheerful / educational]

Output:
- Format: [MP4 / WebM / GIF / image sequence]
- Aspect ratio: [16:9 / 9:16 vertical reel / 1:1]
- Resolution: [1920x1080 / 1080x1920 / 3840x2160]
- FPS: [24 / 30 / 60]
- Duration: [5s / 10s / 15s / 30s]
- Negative prompt: [no text, no watermark, no blurry faces, no extra limbs, no flickering]
```

### 1.2 8 Keywords Checklist

Har prompt me ye 8 keywords check karo. Jo scene me nahi hai, wahan `N/A` likho — chup mat rakho, warna model khud guess karega.

| # | Keyword | Kya specify karna hai | Example wording |
|---|---------|----------------------|-----------------|
| 1 | **Procedural modeling** | Code/rules se bane structures, terrain, variation | `procedurally modeled ghat steps and temples with slight per-building variation` |
| 2 | **PBR materials** | Realistic surface: roughness, metalness, normal detail | `PBR wet stone steps, rough sandstone walls, glossy brass bells` |
| 3 | **Instancing** | Ek object ki hazaaron copies, performance ke saath | `instanced oil lamps, instanced trees, instanced crowd silhouettes` |
| 4 | **Shadow mapping** | Shadow softness, length, contact shadow | `soft shadow mapping, long sunrise shadows, contact shadows under boats` |
| 5 | **Water shader** | Reflection, ripple, foam, refraction, flow | `water shader with sunrise reflections, gentle ripples, foam at boat edges` |
| 6 | **Emissive lighting** | Khud glow karne wale sources | `emissive diya flames, emissive temple windows, warm glow spill` |
| 7 | **Particle systems** | Dust, fog, sparks, rain, petals, smoke | `particle system: floating dust, incense smoke, flower petals on water` |
| 8 | **Post processing** | Bloom + color grading (dono saath) | `post processing: soft bloom on flames + warm golden color grading` |

**Checklist (tick before generating):**

- [ ] Procedural modeling — specified / N/A
- [ ] PBR materials — specified
- [ ] Instancing — specified / N/A
- [ ] Shadow mapping — specified
- [ ] Water shader — specified / N/A
- [ ] Emissive lighting — specified / N/A
- [ ] Particle systems — specified / N/A
- [ ] Post processing: bloom + color grading — specified
- [ ] Camera angle + movement — specified
- [ ] Lighting + time of day — specified
- [ ] Mood — specified (ek word, clear)
- [ ] Output: format + resolution + fps + duration — specified

### 1.3 Camera Quick Reference

| Shot chahiye | Angle | Movement |
|--------------|-------|----------|
| Jagah establish karna | Wide establishing | Slow crane up / aerial dolly |
| Character powerful lage | Low angle | Slow dolly-in |
| Suspense / horror | Eye-level, tight frame | Slow push-in, slight handheld shake |
| Product / object hero | Close-up, 45° | Slow orbit 180° |
| Gameplay feel | Over-the-shoulder / third-person | Tracking shot following subject |
| Explainer / tutorial | Flat front / top-down | Static + animated zoom on key element |

### 1.4 Output Quick Reference

| Use case | Format | Aspect | Resolution | FPS | Duration |
|----------|--------|--------|-----------|-----|----------|
| YouTube video | MP4 | 16:9 | 1920x1080 | 30 | 10–30s per shot |
| Vertical reel / Shorts | MP4 | 9:16 | 1080x1920 | 30 | 5–15s |
| Cinematic hero shot | MP4 | 16:9 | 3840x2160 | 24 | 5–10s |
| Smooth game-style | MP4 | 16:9 | 1920x1080 | 60 | 5–10s |
| Loop / sticker | GIF / WebM | 1:1 | 1080x1080 | 24 | 3–5s loop |

---

## 2. Before / After Examples

Har example me: **Weak Prompt** (jo aam taur par likha jata hai) → **Keyword Prompt** (jo likhna chahiye) → **Final Copy-Paste Prompt Block**.

---

### Example 1 — Banaras Ghat Sunrise Scene

**Weak Prompt (Before):**

```text
Banaras ghat sunrise animation, beautiful, realistic, 4k
```

Problem: `beautiful / realistic / 4k` se model ko kuch pata nahi chalta — camera kahan hai, light kaisi hai, paani kaisa dikhega, mood kya hai. Har generation alag ayega.

**Keyword Prompt (After):**

- Scene: Subah ke time Ganga kinare ghat, seedhiyon par diye, naav paani me, mandir peeche, halki dhund.
- Procedural modeling: Ghat steps, temples, houses with variation.
- PBR materials: Wet stone steps, sandstone walls, wooden boats.
- Instancing: Diya lamps, crowd silhouettes, marigold garlands.
- Shadow mapping: Soft long shadows from low sun.
- Water shader: Sunrise reflection, gentle ripples.
- Emissive lighting: Diya flames, temple windows.
- Particle systems: Incense smoke, floating petals, morning mist.
- Post processing: Soft bloom + warm golden grading.
- Camera: Wide establishing, slow crane up from river level.
- Lighting / Mood: Sunrise golden hour, peaceful / spiritual.
- Output: MP4, 16:9, 1920x1080, 30 fps, 10s.

**Final Copy-Paste Prompt:**

```text
Create a cinematic 3D animation scene of Banaras ghat at sunrise: stone steps descending into the Ganga river, wooden boats floating near the shore, ancient temples and old houses behind the ghat, priests and devotees as soft silhouettes, marigold garlands and rows of lit diyas on the steps.

Visual build:
- Procedural modeling: procedurally modeled ghat steps, temples and riverside houses with slight per-building height and color variation
- PBR materials: PBR wet stone steps with subtle reflections, rough sandstone temple walls, weathered wooden boats, glossy brass bells
- Instancing: instanced oil diya lamps along the steps, instanced crowd silhouettes, instanced marigold garlands
- Shadow mapping: soft shadow mapping, long golden shadows from the low sun, contact shadows under boats and steps
- Water shader: river water shader with warm sunrise reflections, gentle ripples, soft foam where boats meet the water
- Emissive lighting: emissive diya flames and temple windows with warm glow spill on nearby stone
- Particle systems: thin incense smoke, floating flower petals on the water, light morning mist over the river
- Post processing: post processing with soft bloom on flames and sun highlights + warm golden color grading

Camera: wide establishing shot at river level, slow crane up revealing the full ghat.
Lighting: sunrise golden hour, low warm sun from the left, soft mist diffusion.
Mood: peaceful, spiritual, timeless.
Output: MP4, 16:9, 1920x1080, 30 fps, 10 seconds.
Negative prompt: no text, no watermark, no modern buildings, no blurry faces, no flickering.
```

---

### Example 2 — Minecraft Scene

**Weak Prompt (Before):**

```text
minecraft world animation, cool, shaders, ultra hd
```

Problem: Biome, time, camera, blocks — kuch defined nahi. `shaders` ek word se water/light/particles ka result random ayega.

**Keyword Prompt (After):**

- Scene: Blocky voxel plains, oak trees, village houses, river, character hill par khada sunset dekh raha hai.
- Procedural modeling: Voxel terrain, hills, trees, village layout.
- PBR materials: Block textures with roughness variation (grass, stone, wood planks).
- Instancing: Grass blocks, leaves, flowers, torches — instanced cubes.
- Shadow mapping: Soft shadows from trees/houses, shader-pack style.
- Water shader: Reflective blocky river, animated ripple normals.
- Emissive lighting: Torches, lanterns, windows at dusk.
- Particle systems: Fireflies, falling leaves, block-break particles.
- Post processing: Bloom on torches/sun + vibrant saturated grading.
- Camera: Third-person tracking, phir slow orbit around character.
- Lighting / Mood: Sunset, epic / cozy adventure.
- Output: MP4, 16:9, 1920x1080, 60 fps, 8s.

**Final Copy-Paste Prompt:**

```text
Create a voxel 3D animation scene in Minecraft style: blocky green plains with oak trees, a small village of wooden houses with cobblestone paths, a river flowing beside the village, and a blocky character standing on a hill looking at the sunset.

Visual build:
- Procedural modeling: procedurally modeled voxel terrain with rolling hills, blocky oak trees and a procedurally laid-out village
- PBR materials: PBR block textures — matte grass blocks, rough cobblestone, wooden planks with grain, slightly glossy water-edge sand
- Instancing: instanced grass blocks, leaf blocks, flowers, torches and fence posts for a dense voxel world
- Shadow mapping: soft shadow mapping in shader-pack style, long sunset shadows from trees and houses
- Water shader: reflective voxel river water shader with animated ripples and orange sunset reflection
- Emissive lighting: emissive torches, hanging lanterns and warm village windows glowing at dusk
- Particle systems: glowing fireflies, falling leaf particles, gentle dust motes in sunlight
- Post processing: post processing with bloom on torches and sun + vibrant saturated color grading

Camera: third-person tracking shot behind the character, then slow orbit around the character revealing the village.
Lighting: sunset, warm orange sun low on the horizon, purple-blue sky gradient.
Mood: epic, cozy, adventure.
Output: MP4, 16:9, 1920x1080, 60 fps, 8 seconds.
Negative prompt: no text, no watermark, no realistic human faces, no smooth non-blocky models, no flickering.
```

---

### Example 3 — Horror Scene (03:00 AM, Suspense)

**Weak Prompt (Before):**

```text
horror room at night, scary ghost, dark animation
```

Problem: `scary` bolne se suspense nahi banta. Time, ek hi light source, silence wala camera movement — ye details hi horror banati hain, aur woh missing hain.

**Keyword Prompt (After):**

- Scene: Purana kamra, raat 03:00 AM, deewar ghadi 3 baja rahi hai, aadha khula darwaza, parde ke peeche halki harkat.
- Procedural modeling: Old room, peeling walls, furniture with wear variation.
- PBR materials: Damp plaster, cracked wood floor, rusted metal bed frame.
- Instancing: Dust-covered books, broken tiles, cobweb strands.
- Shadow mapping: Hard deep shadows, ek hi light se lambi parchaai.
- Water shader: N/A — koi paani nahi (leaking tap ki boond ho to: small drip reflection).
- Emissive lighting: Sirf ek flickering bulb / phone screen glow.
- Particle systems: Floating dust in light beam, halki fog floor par.
- Post processing: Halka bloom sirf bulb par + desaturated cold blue-green grading, vignette.
- Camera: Eye-level tight frame, bahut slow push-in toward door, slight handheld shake.
- Lighting / Mood: 03:00 AM, single practical light, suspense / dread.
- Output: MP4, 9:16 vertical, 1080x1920, 24 fps, 10s.

**Final Copy-Paste Prompt:**

```text
Create a cinematic 3D horror animation scene inside an old abandoned room at 03:00 AM: a wall clock showing exactly 3 o'clock, a half-open creaking door in darkness, a curtain moving slightly with no wind, an empty rusted bed and peeling walls.

Visual build:
- Procedural modeling: procedurally modeled old room with peeling wall patches, cracked floor tiles and worn furniture variation
- PBR materials: PBR damp plaster walls, cracked dark wood floor, rusted metal bed frame, dusty cloth curtain
- Instancing: instanced dust-covered books, broken tiles and cobweb strands in corners
- Shadow mapping: hard shadow mapping with deep black shadows and one long shadow stretching from the doorway
- Water shader: N/A, no water except a single dripping tap with a tiny reflective puddle
- Emissive lighting: one flickering bare bulb as the only emissive light source, weak cold glow
- Particle systems: floating dust particles visible in the bulb light beam, thin fog crawling along the floor
- Post processing: post processing with subtle bloom only on the bulb + desaturated cold blue-green color grading and dark vignette

Camera: eye-level tight frame, very slow push-in toward the half-open door, slight handheld shake, no cuts.
Lighting: 03:00 AM night, single flickering practical bulb, everything else in darkness.
Mood: suspense, dread, silence before something happens.
Output: MP4, 9:16 vertical, 1080x1920, 24 fps, 10 seconds.
Negative prompt: no jump scare, no visible ghost face, no text, no watermark, no bright colors, no fast camera movement.
```

---

### Example 4 — Explainer Reel (2D Motion Graphics)

**Weak Prompt (Before):**

```text
explainer video about how internet works, animated, simple
```

Problem: Style (flat? isometric? character hai ya sirf icons?), text kitna, timing, vertical format — kuch clear nahi. Result ya to cluttered ayega ya boring.

**Keyword Prompt (After):**

- Scene: Flat 2D motion graphics — phone se signal tower, tower se server, server se wapas phone; har step par icon pop + chhota label.
- Procedural modeling: N/A in 3D sense — vector shapes / icon system procedurally arranged on a grid.
- PBR materials: N/A — flat vector colors, no realistic materials; soft drop shadows only.
- Instancing: Repeated data packets (dots) travelling along paths.
- Shadow mapping: N/A — flat soft drop shadows under cards/icons.
- Water shader: N/A.
- Emissive lighting: Glowing signal waves, highlighted active node.
- Particle systems: Data packet particles, small confetti burst at final step.
- Post processing: Halka bloom on glow elements + clean vibrant color grading, high contrast for mobile.
- Camera: Flat front view, smooth animated zoom/pan between steps (2D camera).
- Lighting / Mood: Bright even studio light (flat), cheerful / educational.
- Output: MP4, 9:16 vertical reel, 1080x1920, 30 fps, 15s.

**Final Copy-Paste Prompt:**

```text
Create a flat 2D motion graphics explainer reel showing how the internet works in 4 simple steps: a smartphone sends a request, signal waves travel to a tower, data packets move to a server, and the answer returns to the phone screen. Clean vector icons, rounded shapes, one idea on screen at a time, short bold labels under each step.

Visual build:
- Procedural modeling: N/A for 3D; vector icon system arranged on a clean grid with consistent spacing
- PBR materials: N/A; flat vector colors with soft drop shadows, no realistic textures
- Instancing: instanced data packet dots travelling along animated paths between phone, tower and server
- Shadow mapping: N/A; flat soft drop shadows under icon cards only
- Water shader: N/A
- Emissive lighting: emissive glow on signal waves and the currently active node in each step
- Particle systems: data packet particle trails, small confetti burst when the final answer reaches the phone
- Post processing: post processing with subtle bloom on glowing elements + clean vibrant color grading, high contrast for mobile screens

Camera: flat front view, smooth 2D animated zoom and pan from step to step, ease-in-out motion, elements pop in with slight overshoot.
Lighting: bright even flat lighting, no dramatic shadows.
Mood: cheerful, clear, educational.
Output: MP4, 9:16 vertical reel, 1080x1920, 30 fps, 15 seconds.
Negative prompt: no photorealism, no 3D render look, no long paragraphs of text, no watermark, no cluttered frame.
```

---

## 3. Quick Rules

1. **Adjectives kam, keywords zyada.** `beautiful / scary / cool` ki jagah camera, light, material, particle likho.
2. **8 keywords hamesha.** Jo apply nahi hota wahan `N/A` likho taaki model guess na kare (Explainer example dekho).
3. **Ek mood word.** `peaceful` ya `suspense` — do opposite mood ek saath mat do.
4. **Camera = shot ki jaan.** Angle + movement dono likho; sirf "cinematic camera" kaafi nahi.
5. **Output hamesha last me.** Format, resolution, fps, duration — bina iske default kuch bhi aa sakta hai.
6. **Negative prompt chhota rakho.** Sirf woh 3–5 cheezein jo sach me nahi chahiye.
7. **Ek prompt = ek shot.** Scene badle to naya prompt banao, purane me sab mat ghusao.
