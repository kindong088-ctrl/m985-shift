#!/bin/bash
set -eu
cd "$(dirname "$0")"
umask 077
if [ -n "${CODESPACE_NAME:-}" ]; then
  printf '打开我的复盘 → https://%s-8181.%s\n' "$CODESPACE_NAME" "${GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN:-app.github.dev}"
fi
# Keep the background process isolated from the IDE's GitHub credentials.
nohup env -i HOME="$HOME" PATH="$PATH" LANG=C.UTF-8 PLAYWRIGHT_BROWSERS_PATH="${PLAYWRIGHT_BROWSERS_PATH:-/ms-playwright}" PYTHONPATH=/opt/gok PYTHONDONTWRITEBYTECODE=1 python server.py </dev/null >"$HOME/.review-startup.log" 2>&1 &
