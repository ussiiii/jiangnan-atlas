#!/bin/sh
set -eu
cd "$(dirname "$0")"
TASK=${1:-dev}
case "$TASK" in dev|build|test|preview) ;; *) echo '用法：./run.sh dev|build|test|preview'; exit 1;; esac
if command -v npm >/dev/null 2>&1; then exec npm run "$TASK"; fi
LOCAL_NODE="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node"
if [ ! -x "$LOCAL_NODE" ]; then echo '请安装 Node.js 24（含 npm），然后 npm install'; exit 1; fi
case "$TASK" in
  dev) exec "$LOCAL_NODE" node_modules/vite/bin/vite.js --host 127.0.0.1 ;;
  preview) exec "$LOCAL_NODE" node_modules/vite/bin/vite.js preview --host 127.0.0.1 ;;
  test) exec "$LOCAL_NODE" --experimental-strip-types --test tests/*.test.ts ;;
  build) "$LOCAL_NODE" node_modules/typescript/bin/tsc -b; exec "$LOCAL_NODE" node_modules/vite/bin/vite.js build ;;
esac
