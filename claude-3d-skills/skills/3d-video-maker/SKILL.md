---
name: 3d-video-maker
description: "3D video maker skill — Three.js/Remotion se cinematic 3D fight/action scenes, character animation, camera work, effects (aura, shockwave, hit-stop, particles), vertical/horizontal render aur ffprobe verify. Use jab 3D video, 3D fight scene, anime fight, game-style cinematic, ya reel-style 3D animation banana ho."
version: 1.0.0
---

# 3D Video Maker

Reel lesson (ali.builds.things, 2026-12-26): ek AI ko sab mat do.
Har step ek hi job kare — tabhi fight me weight aata hai.

## 12-Step Pipeline (reel se adapted, local tools)

1. **Design drawings** — character front/side/back concept, colors, silhouette.
   Original-inspired design; copyright model/asset/face copy kabhi nahi.
2. **Body build** — primitives (capsule/box/sphere/cone) se jointed body:
   hips → torso → head, shoulder/elbow, hip/knee pivots. Stiff body = fail.
3. **Detail pass** — cloth folds ki jagah bevel, belt, boots, gloves, cape,
   hair spikes; flat colors + rim light se readable silhouette.
4. **Face** — simple eyes/brows/mouth planes, expression change beats par.
5. **Motion reference** — choreography timeline likho pehle (beats table),
   phir keyframes; video se skeleton extract (GEM-X style) optional hai.
6. **Skeleton/pose** — har beat ki pose define karo: stance, wind-up, strike,
   recoil, landing. Pose-to-pose easing (easeOutCubic strike, easeIn wind-up).
7. **Contact fix** — strike frame par fist/foot target ko actually touch kare;
   "miss by a foot" sabse bada fail hai. Distance check frame par karo.
8. **Power-up charge** — impact se pehle 30-40 frames charge: aura flare,
   particles inward, camera push-in, sound riser.
9. **Hit-stop** — contact par 6-10 frames freeze/slow (time scale 0.05),
   phir release. Bina hit-stop hit slap lagta hai.
10. **Shockwave** — ring + dust + opponent throw-back, screen shake decay.
11. **Physics break** — arena pillars/rocks crack, debris particles, ground crater.
12. **Light & color** — ek low sun (warm directional), fog, vignette,
    color grade; zyada lights scene ko flat kar deti hain.

## Local render route (is machine par verified)

- Three.js scene ek HTML file me, deterministic `setTime(t)` function:
  har frame time se pose/camera/effects compute ho, `requestAnimationFrame`
  par depend mat karo — render reproducible hona chahiye.
- Playwright Chromium headless screenshots: 720x1280 vertical (9:16),
  30 fps, frame-by-frame `page.evaluate(setTime)` + screenshot.
- FFmpeg: frames → H.264 MP4 (`-crf 18 -pix_fmt yuv420p`), synthesized
  audio (impact thumps, riser, whoosh — ffmpeg sine/noise) mux karo.
- Captions: HTML overlay div, Hinglish, beat-synced, bade bold font.
- Verify: `ffprobe` duration/resolution/fps + 3-4 frame screenshots dekh
  kar contact/pose check. Bina dekhe "done" mat bolo.

## Quality bar (Pawan rules)

- Static image / Ken Burns / slideshow = reject. Body, face, hands, sets
  sab move karein; camera bhi choreographed ho (push-in, orbit, shake).
- Characters original-inspired: pehchan silhouette/colors se, lekin model,
  logo, voice, music copyright copy nahi.
- Vertical edits: Hinglish captions, beat-synced cuts.
- Har deliverable: final.mp4 + thumbnail frame + scene source + README.

## References

- `references/fight-choreography.md` — beats, hit-stop, shockwave timing
- `references/character-build.md` — primitive jointed character recipe
- `references/render-pipeline.md` — Playwright + FFmpeg exact commands
- `templates/scene-template.html` — deterministic Three.js starter
