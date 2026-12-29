---
name: animation-skill
description: Full animation skill — 2D/3D animation, motion graphics, video/reel making, 3D scene/website/game prompts. Use whenever Pawan asks for animation, animated video, reel, explainer, horror film scene, Minecraft scene, thumbnail animation, Three.js/Blender/Remotion/GSAP/Manim work, or any AI video/image prompt for a scene. Core rule from bytesize_gyaan reel (saved 2026-12-25): prompt me "sundar / be creative / no mistakes" kaam nahi karta — 8 technical keywords kaam karte hain.
---

# Animation Skill — Its2Pawan

## Core principle
AI ko "sundar banao, be creative, no mistakes" bolne se result random aata hai. Technical keywords + exact values se result repeatable aur professional aata hai. Har 3D scene / website / game / model prompt me ye 8 keywords check karo:

1. **Procedural modeling** — rules/noise se geometry generate
2. **PBR materials** — roughness/metalness/normal, real light response
3. **Instancing** — ek geometry, hazaaron copies, ek draw call
4. **Shadow mapping** — PCFSoft shadows, depth
5. **Water shader** — waves, fresnel, reflection
6. **Emissive lighting** — glowing objects + bloom
7. **Particle systems** — dust, sparks, rain, magic
8. **Post processing** — bloom + color grading, final polish

Detail har keyword ki: `references/8-keywords.md`

## References (kaam ke hisab se padho)
- `references/8-keywords.md` — 8 keywords: kya hai, kab use, exact prompt phrase, implementation, common galti
- `references/prompt-templates.md` — master prompt template + Banaras ghat / Minecraft / horror / explainer before-after examples
- `references/2d-animation.md` — Remotion, GSAP, HyperFrames, Manim, character principles (squash/stretch, anticipation, easing, timing)
- `references/3d-animation.md` — Three.js, Blender MCP, procedural/PBR/instancing/shadows/shaders/particles/post, performance
- `references/video-pipeline.md` — tools kab kaun sa, script→voice→animation→captions→BGM→edit→export→verify, quality checklist

## Pawan quality bar (strict, kabhi compromise nahi)
- Static image / Ken Burns / robot TTS = trash. Detailed animation chahiye: body, face expressions, hands, sets — sab move kare.
- Human-like voice, beat-synced cuts vertical edits me, Hinglish captions.
- Render karke khud frame check karo, phir hi done bolo. Mobile 320px par readable hona chahiye.
- Thumbnail/GFX me real pack assets pehle, AI lookalike nahi.

## Workflow quick
1. Scene decide karo: 2D ya 3D, duration, format (16:9 / 9:16), fps.
2. Prompt template se scene + 8 keywords + camera + lighting + mood likho.
3. Tool choose karo video-pipeline table se.
4. Voice pehle (Piper/Chatterbox), timing usi par animation.
5. Captions word-synced (Faster-Whisper/WhisperX), BGM ducking.
6. Export FFmpeg, quality checklist verify.
