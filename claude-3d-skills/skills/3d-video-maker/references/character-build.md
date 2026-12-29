# Character Build (primitives, original-inspired)

Hierarchy: root(hips) -> torso -> head; shoulderL/R -> upperArm -> elbow -> forearm -> fist;
hipL/R -> thigh -> knee -> shin -> foot. Har joint ek Group, mesh child offset -Y.

- Torso: capsule/box tapered, gi/shirt color; belt torus/box.
- Head: sphere skin tone; hair: cones cluster (spiky) ya bald (smooth + shine).
- Face: eyes chhote dark spheres/planes, brows thin boxes angled = expression.
- Arms/legs: capsules, sleeve color upar, skin neeche; gloves/boots boxes rounded.
- Cape: plane geometry segments, vertex wave sin(t + y) har frame.
- Materials: MeshStandardMaterial flat colors, roughness 0.7; rim via directional back light.
- Scale: total height ~1.8 units; arena pillars 4-6 units.

Pose functions: stance(t) breathing bob, punch(phase), kick(phase), block, charge, recoil, fly.
Phase 0..1 easing se joint rotations lerp karo; kabhi linear mat rakho strike ko.
