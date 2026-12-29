#!/usr/bin/env bash
# Blender + all Its2Pawan 3D/game skills for Claude Code
# Run: curl -fsSL https://raw.githubusercontent.com/Its2Pawan/its2pawan-hq/main/claude-3d-skills/install-blender-3d-skills.sh | bash
set -u
echo "=== Blender install ho raha hai ==="
if command -v blender >/dev/null 2>&1; then
  echo "Blender already installed: $(blender --version 2>/dev/null | head -1)"
elif command -v apt-get >/dev/null 2>&1; then
  sudo apt-get update -y && sudo apt-get install -y blender curl tar python3
elif command -v dnf >/dev/null 2>&1; then
  sudo dnf install -y blender curl tar python3
elif command -v pacman >/dev/null 2>&1; then
  sudo pacman -Sy --noconfirm blender curl tar python
else
  echo "Package manager nahi mila - Blender manually install karo: https://www.blender.org/download/"
fi

echo "=== 3D skills download ho rahi hain ==="
TMP=$(mktemp -d)
curl -fsSL https://codeload.github.com/Its2Pawan/its2pawan-hq/tar.gz/refs/heads/main -o "$TMP/repo.tar.gz"
tar -xzf "$TMP/repo.tar.gz" -C "$TMP"
SRC=$(find "$TMP" -type d -path "*/claude-3d-skills/skills" | head -1)
mkdir -p ~/.claude/skills
cp -r "$SRC"/* ~/.claude/skills/
rm -rf "$TMP"
COUNT=$(find ~/.claude/skills -maxdepth 2 -name SKILL.md | wc -l)
echo "=== Done ==="
blender --version 2>/dev/null | head -1 || echo "Blender: not in PATH"
echo "Claude Code skills installed: $COUNT (in ~/.claude/skills)"
ls ~/.claude/skills | head -30
echo "Ab 'claude' chalao, 3D skills auto-load hongi."
