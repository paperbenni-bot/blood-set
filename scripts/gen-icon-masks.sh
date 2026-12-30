#!/usr/bin/env bash
# Regenerates core/icon_masks.blood from the Lucide icon SVG paths embedded in
# tools/icons/main.blood (uses pkg/svg; needs Blood 0.0.26).
set -euo pipefail
cd "$(dirname "$0")/.."
tmp=$(mktemp)
blood run gen_icons.main > "$tmp"
mv "$tmp" core/icon_masks.blood
chmod 644 core/icon_masks.blood
wc -c core/icon_masks.blood
