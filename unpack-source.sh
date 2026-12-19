#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT"
if ! compgen -G "project-archive/part-*.b64" > /dev/null; then
  echo "Source archive parts are missing." >&2
  exit 1
fi
cat project-archive/part-*.b64 | base64 --decode | tar -xz -C "$ROOT"
echo "Source restored. Run: npm install && npm run dev"
