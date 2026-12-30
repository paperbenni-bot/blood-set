#!/usr/bin/env bash
# Builds the browser package into dist/web/:
#   set-practice.wasm   shared Blood game logic compiled to wasm32-unknown-unknown
#   index.html, start.js   static page and the tiny shell that starts the module
#
# Blood 0.0.26 has no native browser frontend, so there is intentionally no
# JS/DOM game UI here. Needs: blood 0.0.26 on PATH and LLVM 19's wasm-ld
# (wasm-ld-19, or set BLOOD_WASM_LD).
set -euo pipefail
cd "$(dirname "$0")/.."

# Blood 0.0.26 emits LLVM 19 objects, which need LLVM 19's wasm-ld.
if [ -z "${BLOOD_WASM_LD:-}" ]; then
  if command -v wasm-ld-19 >/dev/null 2>&1; then BLOOD_WASM_LD=wasm-ld-19; else BLOOD_WASM_LD=wasm-ld; fi
fi
export BLOOD_WASM_LD
command -v "$BLOOD_WASM_LD" >/dev/null || [ -x "$BLOOD_WASM_LD" ] || {
  echo "wasm-ld-19 not found (install lld-19 or set BLOOD_WASM_LD)" >&2; exit 1
}

rm -rf dist/web
mkdir -p dist/web
echo "==> building set-practice.wasm"
blood build set_web --cdylib --target wasm32-unknown-unknown -o dist/web/set-practice.wasm
cp web/static/index.html web/static/start.js dist/web/
chmod 644 dist/web/index.html dist/web/start.js dist/web/set-practice.wasm
ls -la dist/web
