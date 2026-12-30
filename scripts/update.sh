#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
src=${1:-../dustgame}
git -C "$src" fetch origin codex/vercel-preview
sha=$(git -C "$src" rev-parse FETCH_HEAD)
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
git -C "$src" archive "$sha" | tar -x -C "$tmp"
(cd "$tmp" && npm ci --no-audit --no-fund && npm test)
node scripts/preview.cjs "$tmp/web" "$sha"
(cd "$tmp" && npm run build:web)
cp "$tmp"/LICENSE* "$tmp/web/dist/"
mkdir -p dustgame
rsync -a --delete "$tmp/web/dist/" dustgame/
