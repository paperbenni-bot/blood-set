#!/usr/bin/env bash
# Builds a signed arm64-v8a APK of the Set practice app.
#
# Needs: blood 0.0.26 (on PATH), ANDROID_HOME with platforms;android-34 and
# build-tools;35.0.0, ANDROID_NDK_HOME (NDK r27 or newer), a JDK (javac for the
# updater shim, keytool for debug signing) and zip.
#
# Optional: SIGNING_KEYSTORE (path to a keystore with alias "release") and
# SIGNING_PASSWORD. Without them a throwaway debug key is generated per build.
set -euo pipefail
cd "$(dirname "$0")/.."
: "${ANDROID_HOME:?set ANDROID_HOME to your Android SDK}"
: "${ANDROID_NDK_HOME:?set ANDROID_NDK_HOME to your Android NDK}"

tools="$ANDROID_HOME/build-tools/35.0.0"
platform="$ANDROID_HOME/platforms/android-34/android.jar"
case "$(uname -s)-$(uname -m)" in
  Linux-*) ndk_host=linux-x86_64 ;;
  Darwin-*) ndk_host=darwin-x86_64 ;;
  *) echo "unsupported host: $(uname -s)-$(uname -m)" >&2; exit 1 ;;
esac
# Blood compiles the C23 host with $BLOOD_CC; the NDK's API 28 wrapper targets
# aarch64-linux-android28 and carries its own sysroot. (A host clang-19 in
# BLOOD_CC would compile the host sources against the host libc.)
export BLOOD_CC="$ANDROID_NDK_HOME/toolchains/llvm/prebuilt/$ndk_host/bin/aarch64-linux-android28-clang"
[ -x "$BLOOD_CC" ] || { echo "missing NDK compiler: $BLOOD_CC" >&2; exit 1; }

rm -rf build
mkdir -p build/lib/arm64-v8a

echo "==> building libset.so with Blood"
blood build setapp.main --release --emit cdylib --target android-arm64 \
  -o build/lib/arm64-v8a/libset.so

echo "==> compiling updater Java shim (dex)"
mkdir -p build/classes build/dex
mapfile -t java_sources < <(find app/android/java -name '*.java' | sort)
javac -source 8 -target 8 -Xlint:-options -bootclasspath "$platform" \
  -d build/classes "${java_sources[@]}"
mapfile -t class_files < <(find build/classes -name '*.class' | sort)
"$tools/d8" --release --min-api 28 --lib "$platform" --output build/dex "${class_files[@]}"
ls -la build/dex/classes.dex

echo "==> packaging APK"
"$tools/aapt2" compile --dir app/res -o build/res.zip
"$tools/aapt2" link --manifest app/AndroidManifest.xml -I "$platform" \
  -o build/unaligned.apk build/res.zip
cp build/dex/classes.dex build/classes.dex
(cd build && zip -q -0 unaligned.apk lib/arm64-v8a/libset.so && zip -q unaligned.apk classes.dex)
"$tools/zipalign" -P 16 -f 4 build/unaligned.apk build/aligned.apk

if [ -n "${SIGNING_KEYSTORE:-}" ]; then
  : "${SIGNING_PASSWORD:?set SIGNING_PASSWORD when SIGNING_KEYSTORE is set}"
  keystore="$SIGNING_KEYSTORE"
  alias=release
else
  keystore=build/debug.keystore
  alias=debug
  export SIGNING_PASSWORD=android
  keytool -genkeypair -keystore "$keystore" -alias "$alias" -keyalg RSA -keysize 2048 \
    -validity 10000 -storepass:env SIGNING_PASSWORD -keypass:env SIGNING_PASSWORD \
    -dname "CN=Set Practice Debug" >/dev/null 2>&1
fi
"$tools/apksigner" sign --ks "$keystore" --ks-key-alias "$alias" \
  --ks-pass env:SIGNING_PASSWORD --key-pass env:SIGNING_PASSWORD \
  --out build/set-practice.apk build/aligned.apk
"$tools/apksigner" verify build/set-practice.apk
echo "Built $(pwd)/build/set-practice.apk"
