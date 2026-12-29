#!/bin/bash
set -e
D="$(cd "$(dirname "$0")/.." && pwd)"
for f in SKILL.md references/fight-choreography.md references/character-build.md references/render-pipeline.md templates/scene-template.js; do
  test -s "$D/$f" && echo "PASS $f" || { echo "FAIL $f"; exit 1; }
done
grep -q "hit-stop" "$D/SKILL.md" && echo "PASS hit-stop rule"
echo "3d-video-maker verify OK"
