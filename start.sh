#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
umask 077
addr=http://127.0.0.1:8181
log="$HOME/.review-startup.log"
ready() {
  curl --noproxy '*' --max-time 2 -fsS "$addr/" 2>/dev/null | grep -q '峡谷复盘'
}
if ! ready; then
  echo "正在启动复盘服务…"
  root="${REVIEW_PLUGIN_PATH:-/opt/gok}"
  if [[ ! -r "$root/core/camp_api.py" ]]; then
    echo '缺少复盘组件，请在 Codespaces 中重新生成容器。'
    exit 1
  fi
  env -i HOME="$HOME" PATH="$PATH" LANG=C.UTF-8 PLAYWRIGHT_BROWSERS_PATH="${PLAYWRIGHT_BROWSERS_PATH:-/ms-playwright}" PYTHONPATH="$root" PYTHONDONTWRITEBYTECODE=1 \
    python3 - <<'PY'
import subprocess, sys
from pathlib import Path
with (Path.home()/".review-startup.log").open("w") as log:
    p = subprocess.Popen([sys.executable, "-u", "server.py"], stdin=subprocess.DEVNULL,
                         stdout=log, stderr=log, start_new_session=True)
PY
  for n in {1..40}; do
    if ready; then break; fi
    if grep -qE 'Traceback |ModuleNotFoundError|Address already in use' "$log"; then break; fi
    sleep 0.3
  done
fi
if ! ready; then
  echo "启动失败，8181 没有返回复盘页面。"
  tail -n 12 "$log"
  exit 1
fi
echo "复盘服务已就绪（8181）"
if [[ -n "${CODESPACE_NAME:-}" ]]; then
  printf '打开 → https://%s-8181.%s/\n' "$CODESPACE_NAME" "${GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN:-app.github.dev}"
else
  echo "$addr/"
fi
