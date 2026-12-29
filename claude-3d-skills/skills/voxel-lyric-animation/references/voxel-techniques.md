# Voxel Techniques

## Instancing
- Ek `InstancedMesh(BoxGeometry(1,1,1), MeshLambertMaterial({vertexColors:false}), count)`
  per color group, ya instanceColor use karo ek hi mesh me.
- Static world: matrix ek baar set, `instanceMatrix.needsUpdate` sirf build par.
- 50k cubes tak aaram se chalta hai; usse zyada ho to sirf visible faces
  (greedy meshing) par jao.

## Text in scene (3 tareeke)
1. Canvas texture board: 1024x256 canvas, Devanagari font (Noto Sans
   Devanagari system font), transparent bg, plane par lagao. Sabse reliable
   Hindi ke liye.
2. Star/particle word: canvas par word draw karo, pixel sample karo,
   har filled pixel = ek Point/star sprite. Night scene ke liye best.
3. Box letters: sirf English short words; Hindi conjuncts box se nahi bante.

## Character rig
- Groups: root → hips → torso → head; shoulder pivots torso ke side,
  hip pivots hips ke neeche. Arm/leg mesh pivot se neeche offset (-0.5 height).
- Walk: `armL.rotation.x = sin(t*speed)*0.6`, opposite arm/leg phase flip.
- Face: 64x64 canvas texture head ke front face par; blink = texture swap
  har 3-4s, 0.12s ke liye.

## Camera beats
- Shot types: establish (wide, slow dolly), follow (character ke peeche
  offset lerp), orbit (angle lerp 30-45°), close (face/text).
- Cut hard lyric start par; crossfade sirf scene change par 0.3s.

## Render determinism
- `setTime(t)` pure function: koi accumulated state nahi.
- Playwright: page load, har frame `setTime(i/fps)`, screenshot PNG,
  FFmpeg `-framerate 30 -i frame%05d.png -i song.mp3 -c:v libx264 -crf 18
  -pix_fmt yuv420p -c:a aac -shortest out.mp4`.
- ffprobe se duration/resolution/fps verify, 3 frame extract karke dekho.
