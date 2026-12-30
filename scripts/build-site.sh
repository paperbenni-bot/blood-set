#!/usr/bin/env bash
# Builds the static GitHub Pages site into dist/site/:
#   index.html   download links for the latest Android/Linux release
#   version.json machine-readable version + asset URLs (for scripts/clients)
#
# The version comes from app/AndroidManifest.xml, so it moves with each release.
set -euo pipefail
cd "$(dirname "$0")/.."

manifest=app/AndroidManifest.xml
version=$(sed -n 's/.*android:versionName="\([^"]*\)".*/\1/p' "$manifest" | head -1)
code=$(sed -n 's/.*android:versionCode="\([^"]*\)".*/\1/p' "$manifest" | head -1)
[ -n "$version" ] && [ -n "$code" ] || { echo "could not read version from $manifest" >&2; exit 1; }

repo="https://github.com/paperbenni-bot/blood-set"
rm -rf dist/site
mkdir -p dist/site
sed -e "s/{{VERSION}}/$version/g" -e "s/{{VERSION_CODE}}/$code/g" site/index.html > dist/site/index.html
cat > dist/site/version.json <<JSON
{
  "version": "$version",
  "versionCode": $code,
  "tag": "v$version",
  "release_url": "$repo/releases/tag/v$version",
  "releases_url": "$repo/releases",
  "assets": {
    "android_apk": "$repo/releases/latest/download/set-practice.apk",
    "linux_x86_64": "$repo/releases/latest/download/set-practice-linux-x86_64"
  }
}
JSON
chmod 644 dist/site/index.html dist/site/version.json
ls -la dist/site
