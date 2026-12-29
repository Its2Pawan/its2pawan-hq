---
name: pbr-resources
description: Realistic PBR material resources for games/renders — physicallybased.info measured values, ambientCG CC0 textures/HDRIs, Material Maker procedural authoring. Use for realistic game textures, materials, lighting values.
---

# PBR Resources (reel DgaSUe8zP_6, verified 2026-12-27)

## 1. Physically Based — https://physicallybased.info
- Database of measured/published PBR values by Anton Palmqvist: sRGB albedo, complex IOR, specular tint, F0 reflectance, density for metals/dielectrics/organics/fluids; also cameras + light sources.
- Data license **CC0 1.0** — free commercial, no credit required (shader ball renders CC BY 4.0, alag).
- API: https://api.physicallybased.info/v2 (materials.json etc.), GitHub AntonPalmqvist/physically-based-api.
- Game use: guess mat karo — metal base color = F0 value yahan se lo, roughness/IOR real values. Three.js MeshStandardMaterial / Godot StandardMaterial3D / Blender Principled sab me same numbers.

## 2. ambientCG — https://ambientcg.com
- 2,000+ PBR materials, 430+ HDRIs, decals, atlases, kuch 3D models/terrain. Maps: color, roughness, normal (GL+DX), displacement, AO (kuch me). 1K–8K JPG/PNG zips, kuch 12K/16K. No account needed. Free API v3, no key.
- License **CC0 1.0** sab assets + preview renders — commercial, modify, redistribute, credit optional.
- Game use: mobile/browser ke liye 1K JPG, desktop 2K; 4K+ sirf hero surfaces. Download karke apne repo/CDN me rakho, hotlink nahi. API ek bande ka hai — cache karo, enterprise reliability expect mat karo.

## 3. Material Maker — https://github.com/RodZill4/material-maker
- Procedural texture authoring + 3D model painting, Godot-based node graph (~250 nodes), Substance-style free alternative.
- License **MIT** (editor). Community materials ka license alag se check karo.
- Export: albedo/metallic/roughness/emission/normal/depth PNG maps; Godot/Unity/Unreal/Blender/Shadertoy. Version 1.8 (Oct 2026).
- Game use: custom seamless textures jo ambientCG me nahi milein (stylized, specific pattern), 3D SDF nodes se seam-free. Desktop app hai — is machine par installed nahi, zaroorat par release binary.

## Workflow (realistic render)
1. Values physicallybased.info se (F0/albedo/IOR).
2. Texture maps ambientCG CC0 (1K mobile / 2K desktop), Poly Haven HDRI lighting ke saath.
3. Missing/custom material Material Maker procedural.
4. Credit line optional lekin achha: "Textures: ambientCG (CC0), values: physicallybased.info".
5. Har asset ka license download time par dobara confirm karo — sites badal sakti hain.
