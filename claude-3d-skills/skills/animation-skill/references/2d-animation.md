# 2D Animation — Practical Reference

> Pawan ke liye 2D animation ka kaam-wala guide. Tool kab use karna hai, character kaise move karega, aur quality bar kya hai — sab ek jagah. Theory kam, production zyada.

---

## 1. Tools — Kab Kaun Sa

| Tool | Kya hai | Best for | Avoid when |
|---|---|---|---|
| **Remotion** | React code-to-video. Component = scene, frame = time. | Programmatic video, data-driven scenes, captions, vertical edits, repeatable templates, beat-synced cuts | Ek-off haath se drawn character acting (wahan rig/drawing tool better) |
| **GSAP** | Web animation library (JS). Timeline, tween, easing master. | Web/UI animation, SVG character rig, interactive preview, HTML scene ko animate karke record/render | Long MP4 render pipeline akela GSAP se — render ke liye HyperFrames/Remotion chahiye |
| **HyperFrames** | HTML/CSS/JS to MP4. Browser scene ko frame-by-frame render karta hai. | HTML/CSS se bane scenes, GSAP timeline ko video banana, text/kinetic typography, dashboards/UI mockup video | Complex React state/data video (Remotion cleaner hai) |
| **Manim** | Python math/concept animation engine (3Blue1Brown style). | Math, physics, algorithm, graph, formula morph, concept explainer | Character drama, lip-sync, cartoon acting |

### Quick decision

```
Video data/template se repeat hoga?        -> Remotion
Scene HTML/CSS/SVG hai, web jaisa hai?      -> GSAP (+ HyperFrames render ke liye)
HTML page ko seedha MP4 banana hai?         -> HyperFrames
Formula/graph/concept samjhana hai?         -> Manim
Character acting / drama hai?               -> Rig + keyframe principles (Section 3)
                                               render Remotion/HyperFrames se
```

### Basic workflow — har tool

**Remotion**
1. `Composition` define karo: width, height, fps, durationInFrames.
2. Scene ko React components me todo: `<Background/> <Character/> <Captions/>`.
3. `useCurrentFrame()` + `interpolate()` / `spring()` se har motion drive karo. CSS animation / `setTimeout` nahi — frame hi sach hai.
4. Audio ko `<Audio>` se lagao, captions ko frame-range se sync karo.
5. Preview Studio me, phir render: `npx remotion render <CompId> out/video.mp4`

**GSAP**
1. SVG/HTML rig banao: har body part alag element/group (`#head`, `#arm-l`, `#mouth`).
2. `gsap.timeline()` me beats rakho: anticipation → action → follow-through → settle.
3. Easing har tween pe soch ke lagao (Section 3). Default linear kabhi nahi, jab tak machine/robotic motion na chahiye ho.
4. Web pe live chalao, ya HyperFrames/frame-capture se MP4 render karo.

**HyperFrames**
1. Ek HTML file = ek scene/video. CSS se layout, GSAP se timeline.
2. Timeline ko seekable rakho (global timeline expose karo) taaki renderer har frame pe exact time pe ja sake.
3. Fonts/assets local rakho, network pe depend mat karo — render me missing asset = kharab frame.
4. Render karke MP4 nikalo, phir audio/captions check karo.

**Manim**
1. `Scene` class banao, objects (`Text`, `MathTex`, `Axes`, `Circle`) define karo.
2. `self.play(Create(...), Transform(...), run_time=...)` se beats banao.
3. Ek concept = ek scene. Zyada cheezein ek saath mat ghusao.
4. Render: `manim render -qm scene.py SceneName` (quality flag kaam ke hisaab se).

---

## 2. Code Snippets (chhote, kaam ke)

### GSAP tween — anticipation + action + follow-through

```js
const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

tl.to("#character", { y: 12, scaleY: 0.92, duration: 0.18, ease: "power2.in" })   // anticipation: dabna
  .to("#character", { y: -140, scaleY: 1.06, duration: 0.38, ease: "power3.out" }) // jump: stretch
  .to("#arm-l",     { rotation: -50, transformOrigin: "top center", duration: 0.38 }, "<")
  .to("#character", { y: 0, scaleY: 0.9, duration: 0.22, ease: "power2.in" })      // land: squash
  .to("#character", { scaleY: 1, duration: 0.3, ease: "elastic.out(1, 0.5)" });    // settle
```

Rule: `transformOrigin` joint pe rakho (shoulder, neck, hip) — warna part ajeeb jagah se ghoomega.

### Remotion interpolate — frame se motion

```tsx
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";

export const CharacterJump = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 0-10f anticipation (neeche dabna), 10-28f jump upar
  const y = interpolate(frame, [0, 10, 28, 44], [0, 14, -150, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const squash = interpolate(frame, [0, 10, 18, 44, 52], [1, 0.9, 1.07, 0.9, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pop = spring({ frame: frame - 10, fps, config: { damping: 12, stiffness: 180 } });

  return (
    <div style={{ transform: `translateY(${y}px) scaleY(${squash}) scale(${0.9 + pop * 0.1})` }}>
      {/* character layers: body, head, hands, face */}
    </div>
  );
};
```

Rule: Remotion me har cheez frame ka function honi chahiye. Random, Date.now(), CSS transition — teeno render todte hain.

### Easing cheat — CSS cubic-bezier

```css
/* standard ease-out: tez shuru, soft rukna */
transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
/* ease-in-out: dono taraf soft, camera pan ke liye */
transition-timing-function: cubic-bezier(0.65, 0, 0.35, 1);
/* back-out: halka overshoot, pop-in ke liye */
transition-timing-function: cubic-bezier(0.34, 1.56, 0.64, 1);
```

---

## 3. Character Animation Principles

### Squash & Stretch
- Volume same rakho: dabao to chaura, kheecho to lamba-patla. Volume badal gaya to character rubber/liquid lagega.
- Jump: land pe squash (`scaleY 0.85–0.92`), hawa me stretch (`scaleY 1.05–1.12`).
- Face pe bhi: shock me head halka stretch, hasne me squash. Subtle rakho drama me, zyada cartoon/comedy me.

### Anticipation
- Badi action se pehle ulta chhota move: jump se pehle ghutne modna, punch se pehle haath peeche, bhaagne se pehle peeche jhukna.
- Bina anticipation action achanak aur kamzor lagti hai. 6–12 frames (24/30fps pe) kaafi hain.

### Easing
- **Ease-out** (tez → slow): cheez rukti hai, land karti hai, screen pe aati hai. Sabse zyada yahi use hoga.
- **Ease-in** (slow → tez): cheez girti hai, exit karti hai, gravity.
- **Ease-in-out**: camera pan, smooth slide, dono taraf naram.
- **Linear**: sirf constant machine motion, conveyor, background scroll. Character pe linear = robot.
- GSAP naam: `power2.out`, `power3.inOut`, `back.out(1.7)`, `elastic.out(1, 0.5)`, `bounce.out` (bounce sirf comedy me, drama me kabhi nahi).

### Timing & Spacing
- Timing = action kitne frames legi. Spacing = un frames me position kitna badlega (easing yahi control karta hai).
- Fast action = kam frames + bade gaps. Heavy/slow = zyada frames, shuru me chhote gaps.
- Ek hi action ko sab parts pe same timing mat do — head, haath, kapde 2–4 frame offset rakho, warna puppet lagega.

### Follow-Through & Overlapping Action
- Main body ruk jaye, baaki cheezein baad me rukti hain: baal, kapda, haath, gaal, accessory.
- Character rukne ke 4–10 frame baad tak secondary parts settle hote rahein.
- Direction badle to parts pehle purani direction me jaayein, phir nayi me aayein (drag).

### Staging
- Ek frame me ek hi main idea. Jo dikhana hai wo bada, saaf silhouette me, background se alag contrast me.
- Character ko background me ghulne mat do: rim light / outline / halka blur ya desaturate background.
- Camera angle emotion batata hai: low angle = power, high angle = kamzor/chhota, close-up = emotion.

### Arcs
- Natural motion seedhi line me nahi hoti: haath, head, jump — sab arc me chalte hain.
- Do keyframes ke beech seedha lerp karoge to motion robotic lagegi. Beech me arc wala midpoint keyframe dalo.
- Head turn bhi halka sa upar-neeche arc leta hai, sirf left-right slide nahi.

### Secondary rules (bhoolna mat)
- **Exaggeration**: pose ko real se 10–20% zyada saaf karo, warna screen pe flat lagta hai.
- **Appeal / silhouette**: pose ko kala bhar ke dekho — samajh aaya to pose sahi hai.
- **Hold**: important pose/emotion ko kuch frames rok ke rakho. Har frame move karna zaroori nahi; sahi jagah ruka hua pose zyada bolta hai.

---

## 4. Pawan Quality Bar (Strict — Non-Negotiable)

Ye rules todne wala output reject hoga, chahe baaki sab sahi ho:

- ❌ **Static image / Ken Burns bilkul nahi.** Photo pe slow zoom-pan lagana animation nahi hai.
- ❌ **Robot TTS nahi.** Voice human-like honi chahiye — saans, pause, emotion, sahi jagah zor. Flat padhi hui line = reject.
- ✅ **Detailed animation, sab kuch move kare:**
  - **Body** — weight shift, jhukna, saans lena (idle me bhi halki movement).
  - **Face expressions** — aankhein (blink, nazar ki direction), bhavein, munh. Ek hi face poori video me chipka nahi rahega.
  - **Hands** — gesture bolne ke saath, ungliyan/hatheli pose ke hisaab se. Haath side me latke hue freeze nahi.
  - **Sets / backgrounds** — parde, pankha, light, bahar ki harkat, parallax. Background bhi zinda lage, poster nahi.
- ✅ **Vertical edits me beat-synced cuts** — cut music ke beat/drop pe lage, random jagah nahi. Caption pop aur zoom bhi beat pe.
- ✅ **Vertical me Hinglish captions** — jaise bola gaya, waisa likha (Roman Hinglish), bade saaf font me, safe-zone ke andar, shabd-dar-shabd ya chhote chunk me highlight ke saath.
- ✅ Har scene render ke baad **play karke check** karo: lip-sync, caption timing, beat cut, expression change — bina dekhe "done" nahi bolna.

---

## 5. Scene Planning

### Storyboard
Har scene ke liye pehle ye likho (table ya sketch, jo fast pade):

| # | Shot | Character action | Expression | Dialogue / VO | Camera | Duration |
|---|---|---|---|---|---|---|
| 1 | Wide | Darwaza kholta hai | Thaka hua | "…" | Static, halka push-in | 3s |
| 2 | Close-up | Phone dekhta hai | Shock | "…" | Cut on beat | 2s |

- Shot size soch ke: wide = jagah/samajh, medium = action, close-up = emotion.
- Ek scene me camera bina wajah mat ghumao. Movement ka matlab hona chahiye.

### Keyframes
1. Pehle **key poses** banao: shuru, anticipation, action peak, settle, end. Inhi se kahani samajh aani chahiye.
2. Phir beech ke frames (in-betweens) easing/spacing se bharo.
3. Timing chart rakho: kaun sa pose kis frame pe, kitna hold. Bina chart ke lip-sync aur beat dono bigadte hain.
4. Pose test: keyframes ko slideshow ki tarah dekho — bina in-between ke action padha ja raha hai to base sahi hai.

### Lip-Sync Note
- Munh ke shapes (visemes) basic set rakho: band (M/B/P), khula (A), gol (O/U), daant dikhe (E/I), halka khula (baaki).
- Har shabd pe perfect shape zaroori nahi — **zor wale shabd** aur **band munh wale sounds (m/b/p)** sahi pakdo, baaki flow me chalega.
- Munh dialogue se 1–2 frame pehle khulna shuru ho to natural lagta hai; peeche reh gaya to dubbing lagti hai.
- Sirf munh mat hilao: bolne ke saath head ka halka nod, bhavein aur haath ka gesture bhi sync rakho.
- Voice pehle record/final karo, animation uske baad usi pe banao. Ulta karoge to sync kabhi nahi baithega.

### Caption Timing
- Caption audio ke shabd ke saath aaye, pehle se poori line chipki na ho. Word-by-word ya 2–4 shabd ke chunk best hain vertical me.
- Ek caption screen pe kam se kam ~0.8–1s rahe taaki padha ja sake; bahut tez dialogue hai to chunk chhota karo, font nahi.
- Beat-synced edit me caption ka pop/highlight beat pe rakho, lekin shabd ka time audio se hi aayega — beat ke liye shabd late mat karo.
- Safe zone: neeche ka UI area (username, buttons) aur upar ka area chhodo; caption beech-neeche ke safe hisse me rakho.
- Hinglish spelling consistent rakho poori video me (ek hi shabd har jagah ek jaisa).

### Final checklist (render se pehle)
- [ ] Koi static/Ken Burns scene nahi hai
- [ ] Body, face, hands, background — chaaron me movement hai
- [ ] Voice human-like hai, robot TTS nahi
- [ ] Lip-sync zor wale shabdon pe sahi hai
- [ ] Captions Hinglish, sahi timing, safe-zone me
- [ ] Vertical hai to cuts beat pe hain
- [ ] Poora video play karke dekha hai, sirf render success nahi dekha
