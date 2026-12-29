#!/usr/bin/env bash
# Frontend-only verify: typecheck + production build must pass.
set -euo pipefail
cd "$(dirname "$0")/.."
[ -d node_modules ] || npm install
npm run typecheck
npm run build
echo "VERIFY PASSED"
