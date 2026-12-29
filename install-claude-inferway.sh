#!/usr/bin/env bash
# Claude Code + Inferway (qwen/qwen4-35b-a3b-uncensored) one-shot installer
# Run: curl -fsSL <raw-url> | bash   (asks for API key input first)
set -u
MODEL="qwen/qwen4-35b-a3b-uncensored"
BASE="https://api.inferway.ai"

printf "Inferway API key paste karo: " > /dev/tty
IFS= read -r -s K < /dev/tty
printf "\n" > /dev/tty
K="$(printf %s "$K" | tr -d '[:space:]' | sed 's/^[Bb]earer//')"
echo "Key length: ${#K} - key test ho rahi hai..."

BODY="{\"model\":\"$MODEL\",\"max_tokens\":16,\"messages\":[{\"role\":\"user\",\"content\":\"hi\"}]}"
S1=$(curl -s -o /tmp/iw1 -w "%{http_code}" "$BASE/v1/messages" -H "Authorization: Bearer $K" -H "anthropic-version: 2023-06-01" -H "content-type: application/json" -d "$BODY")
S2=$(curl -s -o /tmp/iw2 -w "%{http_code}" "$BASE/v1/messages" -H "x-api-key: $K" -H "anthropic-version: 2023-06-01" -H "content-type: application/json" -d "$BODY")
echo "Bearer: $S1 | x-api-key: $S2"
if [ "$S1" = "200" ]; then MODE=bearer
elif [ "$S2" = "200" ]; then MODE=apikey
else
  echo "KEY REJECTED - dono format fail. Inferway console (https://inferway.ai/console) se nayi key banao."
  head -c 300 /tmp/iw1; echo
  exit 1
fi
echo "Key OK, mode: $MODE - ab Claude Code install ho raha hai..."
curl -fsSL https://claude.ai/install.sh | bash
export PATH="$HOME/.local/bin:$PATH"
grep -qxF 'export PATH="$HOME/.local/bin:$PATH"' ~/.bashrc 2>/dev/null || echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc
mkdir -p ~/.claude
K="$K" MODE="$MODE" MODEL="$MODEL" BASE="$BASE" python3 - <<'PY'
import json, os, pathlib
p = pathlib.Path.home() / ".claude" / "settings.json"
cfg = json.loads(p.read_text()) if p.exists() else {}
m = os.environ["MODEL"]
env = cfg.setdefault("env", {})
env.update({
 "ANTHROPIC_BASE_URL": os.environ["BASE"],
 "ANTHROPIC_MODEL": m,
 "ANTHROPIC_DEFAULT_HAIKU_MODEL": m,
 "ANTHROPIC_DEFAULT_SONNET_MODEL": m,
 "ANTHROPIC_DEFAULT_OPUS_MODEL": m,
 "CLAUDE_CODE_SUBAGENT_MODEL": m,
 "CLAUDE_CODE_MAX_CONTEXT_TOKENS": "1000000"})
if os.environ["MODE"] == "bearer":
    env["ANTHROPIC_AUTH_TOKEN"] = os.environ["K"]; env["ANTHROPIC_API_KEY"] = ""
else:
    env["ANTHROPIC_API_KEY"] = os.environ["K"]; env["ANTHROPIC_AUTH_TOKEN"] = ""
p.write_text(json.dumps(cfg, indent=2)); p.chmod(0o600)
print("Permanent setup done:", p)
PY
unset K
claude --version
claude -p "Reply with only: OK"
echo "Done. Ab sirf 'claude' chalao."
