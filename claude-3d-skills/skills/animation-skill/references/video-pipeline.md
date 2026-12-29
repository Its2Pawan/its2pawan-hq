# Video Pipeline — Tools, Flow & Quality Verify

> Practical reference: kaun sa tool kab use karna hai, poora pipeline flow, aur export se pehle verify checklist.
> Rule: Ek kaam ke liye ek tool. Sab kuch ek hi tool se karne ki koshish = slow, buggy, quality down.

---

## 1. Tools — Kab Kaun Sa Use Karo

| Tool | Kab Use Karo (Best For) | Kab Mat Karo | Practical Note |
|---|---|---|---|
| **FFmpeg** | Export, convert, concat, trim, resize, fps change, audio mux, thumbnail extract, loudness normalize | Complex animation / motion design banane ke liye | Pipeline ki backbone hai. Har final export FFmpeg se hi verify/convert karo. `ffmpeg -i in.mp4 -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k out.mp4` |
| **HyperFrames** | HTML/CSS/JS se MP4 — title card, intro, outro, lower-third, text animation, logo reveal | Lambi story animation / character scene | Design browser me perfect dikhta hai to render bhi waisa hi hoga. Short 3–8 sec segments ke liye best. |
| **Remotion** | React-based motion graphics, data-driven video, captions animation, template video (same design, alag text/audio) | One-off simple trim/convert | Component reuse hota hai. Series / daily video ke liye best — ek template, 100 videos. |
| **GSAP** | Smooth animation timing — easing, stagger, timeline, character/object movement (web/HyperFrames/Remotion ke andar) | Standalone video export | GSAP animation engine hai, exporter nahi. HyperFrames/HTML ke andar use karo, phir render karo. `gsap.to(el, {x:100, duration:0.8, ease:"power3.out"})` |
| **Piper** | Free offline TTS — narration draft, Hindi/English voiceover, bina internet/API cost | Expressive acting, villain/emotional voice | Fast + offline + free. Pehle Piper se timing lock karo, final expressive voice baad me replace kar sakte ho. |
| **Faster-Whisper** | Word-synced captions — audio se word-level timestamps, SRT/ASS banana | Speaker pehchan (diarization) | Whisper se 4x fast. Captions ke liye default choice. `word_timestamps=True` on rakho. |
| **Auto-Editor** | Silence cut — dead air, long pauses auto remove, talking-head / gameplay rough cut | Story animation jahan pause intentional hai (comedy timing, suspense) | Pehle rough cut Auto-Editor se, phir manual fine-tune. Margin `--margin 0.2s` rakho taaki word na kate. |
| **MoviePy** | Python me transitions, BGM ducking (voice aate hi music low), overlay, text clip, quick assembly | Heavy/long render, frame-perfect motion graphics | Scriptable editing ke liye best. Render slow hai — final encode FFmpeg ko do. |
| **WhisperX** | Word timing + diarization — kaun kab bola (multi-speaker), precise alignment | Single-speaker simple captions (wahan Faster-Whisper kaafi hai) | Dialogue scenes, interview, podcast clips ke liye. Setup Faster-Whisper se heavy hai. |
| **Chatterbox / Fish Speech** | Expressive / villain / character voice — emotion, style, voice cloning (sirf apni ya consent wali voice) | Plain narration jahan Piper kaafi hai | Quality high, compute bhi high. Sirf hero/villain lines ke liye use karo, poori narration ke liye nahi. |
| **AudioCraft** | Prompt se BGM / SFX generate — "dark horror drone", "upbeat gaming loop" | Copyrighted song copy karna, exact known track chahiye ho | BGM hamesha voice se neeche rakho (-18 to -24 dB under dialogue). Loop point check karo. |
| **Manim** | Maths/science/diagram animation — formula, graph, geometry, explainer visuals | Character/story animation, gaming video | 3Blue1Brown style ke liye. Scene-by-scene render karo, poora video ek scene me mat banao. |
| **LosslessCut** | Bina re-encode ke cut/trim — badi recording se clip nikaalna, quality loss zero | Effects, transitions, captions burn karna | Keyframe cut hai, isliye super fast. Rough clip extraction ke liye, final edit ke liye nahi. |

### Quick Decision

```text
Convert / export / join karna hai?        -> FFmpeg
Title / intro / text animation?           -> HyperFrames (+ GSAP)
Template se roz video banana hai?         -> Remotion
Smooth movement / easing chahiye?         -> GSAP
Free offline narration?                   -> Piper
Villain / emotional voice?                -> Chatterbox / Fish Speech
Captions word-sync chahiye?               -> Faster-Whisper
Kaun kab bola, ye bhi chahiye?            -> WhisperX
Silence / pause kaatna hai?               -> Auto-Editor
BGM ducking + transitions (Python)?       -> MoviePy
Prompt se background music?               -> AudioCraft
Maths / diagram samjhana hai?             -> Manim
Bina quality loss clip kaatna hai?        -> LosslessCut
```

---

## 2. Full Pipeline Flow

```text
Script -> Voice -> Animation -> Captions -> BGM -> Edit -> Export -> Verify
```

Har stage ka output agli stage ka input hai. Stage skip karoge to verify me pakda jayega, wahan fix mehenga padta hai.

### Stage 1 — Script
- Hook pehle 2 second me. Ek line = ek idea.
- Dialogue bolke padho — jo line bolne me atke, wo TTS me bhi atkegi.
- Scene list banao: `scene_id | dialogue | visual | duration_estimate`
- Output: `script.md` / `scenes.json`

### Stage 2 — Voice
- Draft/narration: **Piper** (offline, fast). Character/villain lines: **Chatterbox / Fish Speech**.
- Ek scene = ek audio file (`scene_01.wav`). Poora video ek file me mat banao — ek line galat hui to poora dobara.
- Sample rate fix rakho: 44.1 kHz ya 48 kHz, mono voice ke liye kaafi hai.
- Output: `audio/scene_*.wav` + har file ki duration note karo (animation timing isi se chalegi).

### Stage 3 — Animation
- Voice duration ke hisaab se scene timing lock karo — animation voice ko follow kare, ulta nahi.
- Title/intro: **HyperFrames + GSAP**. Motion graphics/template: **Remotion**. Diagram: **Manim**.
- Har scene alag render karo (`scene_01.mp4`), phir jodo. Ek scene fail ho to sirf wahi re-render.
- Static image par Ken Burns / slow zoom ko animation mat samjho — character/object me actual movement rakho.
- Output: `render/scene_*.mp4` (bina audio ke ya guide audio ke saath)

### Stage 4 — Captions
- Final voice audio par **Faster-Whisper** (`word_timestamps=True`) chalao. Multi-speaker hai to **WhisperX**.
- Word-sync style: current word highlight, max 2 line, ek line me ~5-7 word (vertical video me 3-5).
- Spelling manually check karo — naam, Hindi words, Hinglish captions me Whisper galti karta hai.
- Output: `captions.srt` / `captions.ass` (ASS = styling control zyada)

### Stage 5 — BGM
- **AudioCraft** se prompt BGM ya library track. Mood scene ke hisaab se: horror = low drone, comedy = light loop.
- BGM volume dialogue se **-18 to -24 dB neeche**. Voice dab rahi hai to BGM galat hai, voice nahi.
- **MoviePy** se ducking: voice start = BGM fade down, voice end = BGM fade up.
- Output: `audio/bgm.wav` (loop-ready, start/end fade ke saath)

### Stage 6 — Edit
- Scene clips jodo: **FFmpeg concat** (same codec/resolution ho to) ya **MoviePy** (transitions chahiye to).
- Silence/pauses: **Auto-Editor** se rough cut, phir comedy/suspense wale intentional pause wapas rakho.
- Transitions simple rakho: cut > fade > fancy transition. Har scene me alag transition = amateur look.
- Captions burn-in ya soft-sub — platform ke hisaab se decide karo (Reels/Shorts = burn-in).
- Output: `edit/master_v1.mp4`

### Stage 7 — Export
- **FFmpeg** final encode:
  ```bash
  # Horizontal (YouTube)
  ffmpeg -i master.mp4 -c:v libx264 -crf 18 -preset slow -pix_fmt yuv420p \
    -r 30 -c:a aac -b:a 192k -movflags +faststart final_1080p.mp4

  # Vertical (Shorts/Reels) — 1080x1920
  ffmpeg -i master.mp4 -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920" \
    -c:v libx264 -crf 18 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k \
    -movflags +faststart final_vertical.mp4
  ```
- Resolution/fps platform ke hisaab se: YouTube 1920×1080, Shorts/Reels 1080×1920, fps 24/25/30 (source se match karo, upconvert mat karo).
- Output: `export/final.mp4` (+ thumbnail frame FFmpeg se extract karo)

### Stage 8 — Verify
- Neeche wali checklist poori chalao. **Verify fail = export final nahi hai**, chahe render kitna bhi lamba laga ho.
- Fix karke sirf affected scene/stage dobara karo, poora pipeline nahi.

---

## 3. Quality Verify Checklist

Export ke baad, upload se pehle — har point tick karo:

### Render & Visual
- [ ] **Render test:** Poora video start-to-end ek baar bina skip kiye dekha (sirf preview frames nahi)
- [ ] **Frame check:** Har scene ka pehla/mid/last frame check — face crop nahi, text crop nahi, safe-area ke andar hai
- [ ] **No static frames:** Koi scene frozen/static image jaisa nahi lag raha; movement har scene me hai
- [ ] **No watermark:** Kisi tool ka watermark/logo frame me nahi hai
- [ ] **Resolution/fps:** Sahi hai (1080×1920 vertical / 1920×1080 horizontal), fps source se match, koi stretch/squash nahi
- [ ] **Mobile preview 320px:** Video ko 320px width par chhota karke dekha — text padh sakte ho, face dikh raha hai, captions clear hain

### Audio
- [ ] **Audio sync:** Lip/voice aur visual sync me hai, drift nahi (video ke end me bhi check karo, sirf start me nahi)
- [ ] **Loudness:** Overall ~-14 LUFS (YouTube/Shorts), voice clear, BGM voice ko daba nahi raha
  ```bash
  ffmpeg -i final.mp4 -af loudnorm=print_format=json -f null -
  ```
- [ ] **No clipping:** Peak 0 dB se upar nahi, koi crackle/distortion nahi
- [ ] **Silence check:** Start/end me lambi dead silence nahi, beech me unwanted gap nahi

### Captions
- [ ] **Spelling:** Naam, Hindi/Hinglish words sahi likhe hain (Whisper output blindly trust nahi kiya)
- [ ] **Timing:** Caption word ke saath aa raha hai, pehle/baad me nahi; screen par padhne ka time mil raha hai
- [ ] **Placement:** Captions face/UI ko cover nahi kar rahe, platform ke button area (neeche/right) se upar hain

### File
- [ ] **File size:** Platform limit ke andar hai, bina wajah huge nahi (CRF 18–20 aam taur par sahi balance hai)
- [ ] **Codec check:** H.264 + AAC, `yuv420p` — har player/phone par chalega
  ```bash
  ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate \
    -show_entries format=duration,size -of default=noprint_wrappers=1 final.mp4
  ```
- [ ] **Faststart:** `+faststart` laga hai (web par turant play hota hai, poora download nahi mangta)
- [ ] **Thumbnail frame:** Ek saaf frame extract karke dekha — blurry/mid-blink frame thumbnail nahi bana

### Final Rule
- [ ] Ek bhi box untick hai to video **done nahi hai** — fix karo, re-export karo, checklist dobara chalao.

---

## Common Galtiyan (Avoid)

| Galti | Sahi Tareeka |
|---|---|
| Poora video ek hi render/file me banana | Scene-wise render, phir FFmpeg concat |
| Animation pehle, voice baad me fit karna | Voice pehle lock karo, animation uski duration follow kare |
| BGM voice ke barabar volume par | BGM -18 to -24 dB neeche + ducking |
| Whisper captions bina check upload karna | Spelling + timing manually verify |
| Sirf desktop par preview dekhna | 320px mobile preview lazmi hai |
| Har scene me fancy transition | Simple cut/fade, consistency rakho |
| Static image + zoom ko animation bolna | Actual character/object movement rakho |
