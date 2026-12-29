#!/usr/bin/env python3
"""3D Model Maker starter: parametric humanoid blockout + armature + idle/walk actions.
Run: blender --background --python build_model.py -- --name hero --export glb --out ./out
Detailing/sculpt/texture steps are manual or added per brief; this gives a rigged,
animated base to detail on top of. Verify renders before calling anything done.
"""
import argparse, math, os, sys
import bpy
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
ap = argparse.ArgumentParser()
ap.add_argument("--name", default="hero")
ap.add_argument("--height", type=float, default=1.75)
ap.add_argument("--export", choices=["glb", "fbx", "blend"], default="glb")
ap.add_argument("--out", default="./out")
args = ap.parse_args(argv)
H = args.height

bpy.ops.wm.read_factory_settings(use_empty=True)

def part(name, loc, scale, mat=None):
    bpy.ops.mesh.primitive_cube_add(location=loc)
    o = bpy.context.object
    o.name = name
    o.dimensions = scale
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    bev = o.modifiers.new("bevel", "BEVEL"); bev.width = 0.02; bev.segments = 3
    sub = o.modifiers.new("subdiv", "SUBSURF"); sub.levels = 2; sub.render_levels = 3
    bpy.ops.object.shade_smooth()
    if mat: o.data.materials.append(mat)
    return o

def material(name, color, rough=0.6, metal=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*color, 1)
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = metal
    return m

skin = material("skin", (0.85, 0.62, 0.48), 0.55)
cloth = material("cloth", (0.12, 0.14, 0.22), 0.8)
accent = material("accent", (0.75, 0.12, 0.16), 0.4, 0.2)

# Blockout proportions (fractions of height), A-pose-ish
parts = {
    "pelvis": part("pelvis", (0, 0, 0.52*H), (0.30, 0.18, 0.16), cloth),
    "torso":  part("torso",  (0, 0, 0.68*H), (0.38, 0.22, 0.34), cloth),
    "head":   part("head",   (0, 0, 0.93*H), (0.20, 0.22, 0.26), skin),
    "hair":   part("hair",   (0, 0.02, 0.98*H), (0.22, 0.24, 0.14), accent),
}
for side, sx in (("L", 1), ("R", -1)):
    parts[f"upper_arm.{side}"] = part(f"upper_arm.{side}", (sx*0.28, 0, 0.76*H), (0.11, 0.11, 0.30), cloth)
    parts[f"forearm.{side}"]   = part(f"forearm.{side}",   (sx*0.34, 0, 0.56*H), (0.09, 0.09, 0.28), skin)
    parts[f"hand.{side}"]      = part(f"hand.{side}",      (sx*0.36, 0, 0.40*H), (0.07, 0.03, 0.14), skin)
    parts[f"thigh.{side}"]     = part(f"thigh.{side}",     (sx*0.11, 0, 0.36*H), (0.15, 0.16, 0.36), cloth)
    parts[f"shin.{side}"]      = part(f"shin.{side}",      (sx*0.11, 0, 0.15*H), (0.11, 0.12, 0.34), cloth)
    parts[f"foot.{side}"]      = part(f"foot.{side}",      (sx*0.11, -0.05, 0.03), (0.10, 0.24, 0.06), accent)

# Armature
arm_data = bpy.data.armatures.new("rig")
rig = bpy.data.objects.new("rig", arm_data)
bpy.context.collection.objects.link(rig)
bpy.context.view_layer.objects.active = rig
bpy.ops.object.mode_set(mode="EDIT")
BONES = [  # name, head, tail, parent
    ("root", (0,0,0), (0,0,0.1), None),
    ("hips", (0,0,0.52*H), (0,0,0.60*H), "root"),
    ("spine", (0,0,0.60*H), (0,0,0.78*H), "hips"),
    ("head", (0,0,0.84*H), (0,0,1.0*H), "spine"),
]
for side, sx in (("L", 1), ("R", -1)):
    BONES += [
        (f"upper_arm.{side}", (sx*0.24,0,0.80*H), (sx*0.30,0,0.63*H), "spine"),
        (f"forearm.{side}", (sx*0.30,0,0.63*H), (sx*0.35,0,0.46*H), f"upper_arm.{side}"),
        (f"hand.{side}", (sx*0.35,0,0.46*H), (sx*0.36,0,0.36*H), f"forearm.{side}"),
        (f"thigh.{side}", (sx*0.11,0,0.50*H), (sx*0.11,0,0.28*H), "hips"),
        (f"shin.{side}", (sx*0.11,0,0.28*H), (sx*0.11,0,0.06*H), f"thigh.{side}"),
        (f"foot.{side}", (sx*0.11,0,0.06*H), (sx*0.11,-0.14,0.02), f"shin.{side}"),
    ]
for name, head, tail, parent in BONES:
    b = arm_data.edit_bones.new(name)
    b.head, b.tail = Vector(head), Vector(tail)
    if parent: b.parent = arm_data.edit_bones[parent]
bpy.ops.object.mode_set(mode="OBJECT")

# Parent parts to bones (rigid blockout; weight-paint after detailing/retopo)
bone_for = {"pelvis": "hips", "torso": "spine", "head": "head", "hair": "head"}
for pname, obj in parts.items():
    obj.parent = rig
    obj.parent_type = "BONE"
    obj.parent_bone = bone_for.get(pname, pname)

# Actions: idle (breath bob) + walk (leg/arm swing), keyframed on pose bones
def action(name, frames, pose_fn):
    act = bpy.data.actions.new(name)
    rig.animation_data_create()
    rig.animation_data.action = act
    for f in range(1, frames + 1):
        bpy.context.scene.frame_set(f)
        pose_fn(f, frames)
        for pb in rig.pose.bones:
            pb.keyframe_insert("rotation_euler", frame=f)
            pb.keyframe_insert("location", frame=f)
    return act

def reset_pose():
    for pb in rig.pose.bones:
        pb.rotation_mode = "XYZ"
        pb.rotation_euler = (0, 0, 0)
        pb.location = (0, 0, 0)

def idle(f, n):
    reset_pose()
    t = (f - 1) / max(n - 1, 1) * math.tau
    rig.pose.bones["spine"].rotation_euler.x = math.sin(t) * 0.03
    rig.pose.bones["hips"].location.z = math.sin(t) * 0.01

def walk(f, n):
    reset_pose()
    t = (f - 1) / max(n - 1, 1) * math.tau
    s = math.sin(t)
    rig.pose.bones["thigh.L"].rotation_euler.x = s * 0.55
    rig.pose.bones["thigh.R"].rotation_euler.x = -s * 0.55
    rig.pose.bones["shin.L"].rotation_euler.x = max(0.0, -s) * 0.7
    rig.pose.bones["shin.R"].rotation_euler.x = max(0.0, s) * 0.7
    rig.pose.bones["upper_arm.L"].rotation_euler.x = -s * 0.45
    rig.pose.bones["upper_arm.R"].rotation_euler.x = s * 0.45
    rig.pose.bones["hips"].location.z = abs(math.cos(t)) * 0.03

action("idle", 48, idle)
action("walk", 24, walk)
rig.animation_data.action = bpy.data.actions["idle"]

os.makedirs(args.out, exist_ok=True)
base = os.path.join(args.out, args.name)
if args.export == "glb":
    bpy.ops.export_scene.gltf(filepath=base + ".glb", export_format="GLB", export_animations=True)
elif args.export == "fbx":
    bpy.ops.export_scene.fbx(filepath=base + ".fbx", add_leaf_bones=False)
bpy.ops.wm.save_as_mainfile(filepath=base + ".blend")
print(f"MODEL_DONE name={args.name} parts={len(parts)} bones={len(BONES)} actions=idle,walk out={base}.{args.export}")
