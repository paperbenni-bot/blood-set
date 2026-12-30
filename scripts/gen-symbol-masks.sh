#!/usr/bin/env bash
# Regenerates core/symbol_masks.blood from the SVG symbol definitions in
# core/symbols.blood (uses pkg/svg; needs Blood 0.0.28).
set -euo pipefail
cd "$(dirname "$0")/.."
tmp=$(mktemp)
blood run gen_masks.main > "$tmp"
mv "$tmp" core/symbol_masks.blood
wc -c core/symbol_masks.blood
