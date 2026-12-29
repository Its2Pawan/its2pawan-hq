# Fight Choreography

## Beat table (18s vertical example)
| Time | Beat | Camera |
|---|---|---|
| 0-2s | Faceoff, aura flicker, wind | slow push-in |
| 2-3.5s | Dash + first punch exchange | side track |
| 3.5-5s | Kick, block, skid back | low angle |
| 5-7s | Energy charge (40 frames) | orbit push |
| 7-8s | Beam/blast, opponent dodges | whip pan |
| 8-10s | Aerial clash, shockwave rings | crane up |
| 10-12s | Serious punch wind-up, charge | close push |
| 12-12.3s | Hit-stop freeze 10 frames | locked |
| 12.3-14s | Shockwave throw, pillars break | shake + pull back |
| 14-16s | Landing, dust settle, stare | slow orbit |
| 16-18s | Title card / dono stance | hero wide |

## Rules
- Wind-up lamba, strike fast: anticipation 60% time, strike 10%, recoil 30%.
- Hit-stop: contact frame par timeScale 0.05 for 6-10 frames.
- Shockwave: expanding torus/ring opacity fade + radial dust + shake decay exp.
- Speed lines: stretched thin boxes/planes camera-facing, dash par hi.
- Aura: transparent cone/sphere shell, additive blending, scale noise flicker.
- Har strike par contact verify: fist world position vs target distance < 0.15.
