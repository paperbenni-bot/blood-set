# Set Practice

The card game **Set** for Android, written in [Blood](https://github.com/anomalyco/blood) (0.0.26).

Find three cards on which every attribute — shape, colour, shading and count — is either
the same on all three cards or different on all three. The app is a practice table: it
keeps score, times you, counts mistakes and can highlight a set when you are stuck.

**[Download the latest APK](https://github.com/paperbenni-bot/blood-set/releases/latest/download/set-practice.apk)**
· [Releases](https://github.com/paperbenni-bot/blood-set/releases)
· [Continuous build from `main`](https://github.com/paperbenni-bot/blood-set/releases/tag/continuous)

> Status: v0.1.0. The game logic and the whole UI are covered by 21 host tests
> (`blood test`), the APK builds in CI, and device screenshots are still to come — the
> first on-phone run is pending. Please report anything odd you see on your device.

## What it does

- **Full 81-card deck.** 12 cards face up; when the table has no set, 3 more are dealt
  automatically. Found sets are replaced from the deck, and the game ends when the deck
  is empty and no set is left.
- **Set rules in the type system.** A card is a base-3 code: shape (diamond, oval,
  squiggle), colour (red, green, purple), shading (solid, striped, open), count (1–3).
  Three cards form a set when every attribute sums to 0 mod 3.
- **Practice feedback.** Sets found, misses, hints used and elapsed time; a wrong triple
  turns red and clears after 800 ms; a found set flashes a banner (and tells you when
  three extra cards were dealt); hints outline one real set in blue for 2.8 s.
- **No dead ends.** A game-over panel shows the final stats and a Play Again button.
- **Survives rotation and process death.** The game is serialised to JSON for Android's
  instance-state snapshot and restored on open.

## Install

The APK is `arm64-v8a` only (every phone since roughly 2016) and needs Android 9 (API 28)
or newer with Vulkan 1.1.

**From a release:** download `set-practice.apk` from the
[latest release](https://github.com/paperbenni-bot/blood-set/releases/latest) and open it
on the phone (allow installing unknown apps for your browser/file manager).

**With adb:**

```sh
adb install -r set-practice.apk
adb shell am start -n io.github.paperbennibot.set/android.app.NativeActivity
```

No special permissions are requested; the app has no Java/Kotlin code
(`android:hasCode="false"`) and only loads its own native library.

## How it is built

```
core/                    set_core — pure Blood, no FFI, host-testable
  game.blood             card encoding, set rule, deck, pick/hint/deal logic
  game_tests.blood       11 unit tests (rules, deck, random play-out, restarts)
  symbols.blood          diamonds, ovals and squiggles drawn as canvas strokes
  ui_app.blood           State, Msg, update and the whole screen in pkg/ui
  ui_tests.blood         10 headless UI tests (real scene, fake shell + text)
app/                     set_android — the Android NativeActivity package
  main.blood             the four AndroidApp.h exports on top of ui.android.Surface
  package.blood          ffi link: Blood ui deps + the C23 host sources
  AndroidManifest.xml, res/   zero-Java manifest and adaptive icon
  android/               AndroidApp.h + host/ from Blood 0.0.26 (MIT), plus BLOOD-LICENSE
  ui_host_abi.h etc.     Blood ui host headers (MIT)
scripts/build-apk.sh     Blood cdylib -> aapt2 -> zipalign -> apksigner
.github/workflows/android.yml   CI: test, build APK, publish releases
```

There is no Gradle, no Java and no Kotlin: `android:hasCode="false"` starts
`android.app.NativeActivity`, which loads one `arm64-v8a` shared library built by Blood.

- **Blood side (`set_core`).** The whole UI is a `draw(State, ui.View<Msg>)` function and
  an `on(State, Msg, ui.Cmds<Msg>)` update function. Layout uses `pkg/ui` boxes, styles,
  gradients and shadows; the cards' symbols are vector strokes on `v.canvas_static`
  (scanline strokes for solid/striped shading, boundary polylines for open shading).
- **Android side (`set_android`).** `ui.android.Surface` turns the scene into draw lists;
  Blood's C23 host in `app/android/host/` runs the `ANativeActivity` loop, renders with
  Vulkan 1.1 (SwiftShader on the emulator, any Android GPU on a phone) and shapes text
  through Android's `Paint`/`Typeface` over JNI. The host calls four Blood exports:
  `blood_android_open`, `blood_android_event`, `blood_android_snapshot` and
  `blood_android_close`. State lives in a `std.hot` box keyed by the returned handle.

## CI and releases

`.github/workflows/android.yml` runs on every push and pull request:

1. installs JDK 17, Android SDK `platforms;android-34` + `build-tools;35.0.0`, NDK r27c,
   and the pinned Blood 0.0.26 release archive (checksum verified);
2. runs `blood check`, `blood lint` and `blood test` (21 tests);
3. builds `libset.so` and packages the APK with `scripts/build-apk.sh`;
4. uploads the APK as the `set-practice-apk` workflow artifact.

Publishing:

- **Push to `main`** updates the `continuous` prerelease with a fresh
  `set-practice.apk`.
- **Push a `v*` tag** (for example `v0.1.0`) creates a GitHub Release with
  `set-practice.apk` attached and generated notes.

Signing: the workflow uses Android keystore secrets `ANDROID_KEYSTORE_BASE64` (base64 of a
JKS/PKCS12 keystore with alias `release`) and `ANDROID_KEYSTORE_PASSWORD` when they are
set, so release updates share one signing key. Without them it falls back to a throwaway
debug key generated per build (fine for sideloading, but Android will not install an
update signed with a different key).

## Build from source

Prerequisites:

- Blood **0.0.26** on `PATH` (`blood --version`); the release archive includes `std-store`
- Android SDK with `platforms;android-34` and `build-tools;35.0.0` (`ANDROID_HOME`)
- Android NDK r27 or newer (`ANDROID_NDK_HOME`)
- a JDK (`keytool`) and `zip`

```sh
export ANDROID_HOME="$HOME/Android/Sdk"
export ANDROID_NDK_HOME="$HOME/Android/Sdk/ndk/27.2.12479018"
./scripts/build-apk.sh
# -> build/set-practice.apk
```

The script cross-compiles the cdylib with
`blood build setapp.main --release --emit cdylib --target android-arm64`, then packages
and signs the APK with `aapt2`, `zipalign -P 16` and `apksigner`. It points `BLOOD_CC` at
the NDK's `aarch64-linux-android28-clang` so the C23 host is compiled with the NDK
sysroot. Set `SIGNING_KEYSTORE` and `SIGNING_PASSWORD` to sign with your own key.

## Tests

```sh
blood test     # 21 tests, all on the host, no Android tools needed
blood check
blood lint     # 0 findings
```

`core/game_tests.blood` checks the rules exhaustively (each pair of cards has one
completion; greedy play uses the whole deck and terminates) and simulates 300 random
moves. `core/ui_tests.blood` drives the real `ui.Scene` with `ui.FakeShell` and
`ui.OutlineText`: it lays out a phone-sized frame, taps cards and buttons by their
presented coordinates, advances timers, plays a game to the end, restarts from the
game-over panel and round-trips the snapshot.

## Blood on Android: how viable is it?

Short version: for a small app like this it works, and once the pieces are in place it
is quick — the whole APK rebuilds in about 2 seconds warm and the app is a single 1.2 MB
native library. The road there has a few potholes worth knowing about.

**What worked well**

- `pkg/ui` is a real retained UI kit: flex-like layout, styles, text measurement, touch
  routing, timers, animations, accessibility. The same `draw`/`on` code runs in headless
  tests (`ui.FakeShell` + `ui.OutlineText`) in milliseconds — a much better inner loop
  than an emulator.
- Cross-compiling to `android-arm64` is a single flag; the compiler found the NDK through
  `ANDROID_NDK_HOME` and produced a proper 16 KiB-aligned ELF with `SONAME` and only
  `libc.so`/`libm.so`/`libdl.so` as dependencies.
- `ui.android` (surface driver) + the C23 host + Vulkan renderer are complete enough for
  a production-shaped app: zero Java, hardware text shaping through Android's fonts,
  IME/Back handling and instance-state snapshots.
- `std.hot.box_new` / `try_with_box_mut` / `try_box_drop` are a clean pattern for C-ABI
  handles; `@derive(std.Json)` handled the snapshot with no extra code.
- The compiler diagnostics, `blood check`, `blood lint` and native tests were solid.

**Rough edges we hit**

- **`BLOOD_CC` overrides NDK discovery.** A shell exported `BLOOD_CC=clang-19` made Blood
  compile the Android C sources with the host clang and fail with a host-header error
  instead of falling back to the NDK. The build script points `BLOOD_CC` at the NDK's
  `aarch64-linux-android28-clang` explicitly.
- **No public "post a message/timer to the scene" API.** The 500 ms clock tick has to be
  seeded from outside `on()`, where no `ui.Cmds` exists. We push one `ui.engine.Later`
  onto `surface.inner.window.later` at the first `EV_RESIZE` and re-arm from `on()` with
  `cmds.after`. It relies on fields being public today.
- **The host is copied, not packaged.** Six C files and five headers from Blood's
  `pkg/ui` must be vendored into the app (the `ui.android` README lists them), and there
  is no APK command in the toolchain — the 70-line `scripts/build-apk.sh` fills that gap.
- **Android target is `arm64` only (API 28+).** No `x86_64`, no `staticlib`. Fine for
  phones, but it means the APK cannot run natively on an x86_64 emulator image; running
  an `arm64` system image under TCG on an x86_64 host without KVM did not boot reliably
  here (bionic processes segfault, Android's watchdog kills `system_server`), so the
  first device run is on a real phone.
- **Few complete examples.** The `ui.android` docs and the 1,400-line test file are the
  main reference for the four export signatures; the API is discoverable from source, but
  there is no minimal end-to-end Android sample in the Blood repository.

## Licence and credits

The game and app code in this repository are MIT licensed (see `LICENSE`).
`app/android/host/`, `app/android/AndroidApp.h` and the `ui_host_abi*.h`, `ui_clips.h`,
`ui_icons.h` and `mac/ui_types.h` headers are from [anomalyco/blood](https://github.com/anomalyco/blood)
under the MIT licence (see `app/android/BLOOD-LICENSE`). The app is built with Blood's
`ui`, `ui.tokens`, `ui.android` and `motion` packages, fetched at tag `v0.0.26` (pinned in
`package.lock`).
