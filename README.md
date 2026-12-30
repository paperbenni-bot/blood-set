# Set Practice

The card game **Set** for Android (and Linux), written in [Blood](https://github.com/anomalyco/blood) (0.0.26).

Find three cards on which every attribute — shape, colour, shading and count — is either
the same on all three cards or different on all three. The app is a practice table: it
keeps score, times you, counts mistakes and can highlight a set when you are stuck.

**Download:** [Android APK](https://github.com/paperbenni-bot/blood-set/releases/latest/download/set-practice.apk)
· [Linux x86_64 binary](https://github.com/paperbenni-bot/blood-set/releases/latest/download/set-practice-linux-x86_64)
· [Releases](https://github.com/paperbenni-bot/blood-set/releases)
· [Continuous build from `main`](https://github.com/paperbenni-bot/blood-set/releases/tag/continuous)

> Status: v0.1.2. The game rules and UI are covered by 24 host tests (`blood test`), the
> APK runs on a physical Android phone, and CI builds and publishes both the Android APK
> and the Linux binary.

## Screenshots

<p align="center">
  <img src="screenshots/game.png" width="30%" alt="A fresh game: four stats chips and twelve cards">
  &nbsp;
  <img src="screenshots/picked.png" width="30%" alt="Two cards picked, outlined in gold">
  &nbsp;
  <img src="screenshots/hint.png" width="30%" alt="Hint pressed: three cards outlined in blue">
</p>
<p align="center">
  <img src="screenshots/invalid.png" width="30%" alt="A wrong triple turns red">
  &nbsp;
  <img src="screenshots/game-over.png" width="30%" alt="Game over panel with the final stats">
</p>

These renders come from the native Linux build of the same `setui` screen
(`./build/set-linux --headless-render ...`, 2× scale = 822×1720), so they show the exact
layout and drawing code that ships in the Android APK. The `hint`, `picked`, `invalid`
and `game-over` frames are produced by `--demo <state>` through the same update/pick code.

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
- **Safe areas on notched phones.** The Android host reports the status bar, display
  cutout and navigation bar insets to the app, which pads the header and footer so the
  title stays clear of a camera notch (and the buttons stay above the gesture bar).
- **Survives rotation and process death.** The game is serialised to JSON for Android's
  instance-state snapshot and restored on open.

## Install

**Android.** The APK is `arm64-v8a` only (every phone since roughly 2016) and needs
Android 9 (API 28) or newer with Vulkan 1.1. Download `set-practice.apk` from the
[latest release](https://github.com/paperbenni-bot/blood-set/releases/latest) and open it
on the phone (allow installing unknown apps), or:

```sh
adb install -r set-practice.apk
adb shell am start -n io.github.paperbennibot.set/android.app.NativeActivity
```

No special permissions are requested; the app has no Java/Kotlin code
(`android:hasCode="false"`) and only loads its own native library.

**Linux x86_64.** `set-practice-linux-x86_64` is a single self-contained executable
(wgpu-native and the Blood runtime are linked in; it needs a Vulkan driver and the usual
desktop libraries: Wayland/X11, xkbcommon, FreeType, HarfBuzz, Fontconfig):

```sh
chmod +x set-practice-linux-x86_64
./set-practice-linux-x86_64                     # window (X11 or Wayland)
./set-practice-linux-x86_64 --headless-render out.png --frames 2
```

## How it is built

```
core/                    set_core — pure Blood, no FFI, host-testable
  game.blood             card encoding, set rule, deck, pick/hint/deal logic
  game_tests.blood       11 unit tests (rules, deck, random play-out, restarts)
  symbols.blood          diamonds, ovals and squiggles as SVG documents, rasterised
                         with pkg/svg and uploaded as 27 small textures
  ui_app.blood           State, Msg, update and the whole screen in pkg/ui
  ui_tests.blood         13 headless UI tests (real scene, fake shell + text)
app/                     set_android — the Android NativeActivity package
  main.blood             the four AndroidApp.h exports on top of ui.android.Surface
  package.blood          ffi link: Blood ui deps + the C23 host sources
  AndroidManifest.xml, res/   zero-Java manifest and adaptive icon
  android/               AndroidApp.h + host/ from Blood 0.0.26 (MIT), locally patched
                         to dispatch safe-area insets; see BLOOD-LICENSE
  ui_host_abi.h etc.     Blood ui host headers (MIT)
linux/                   set_linux — native desktop window around the same setui screen
scripts/build-apk.sh     Blood cdylib -> aapt2 -> zipalign -> apksigner
scripts/linux-clang      BLOOD_CC wrapper that enables the wgpu-native renderer
screenshots/             offscreen renders of the game states (see above)
.github/workflows/android.yml   CI: test, build APK + Linux binary, publish releases
```

There is no Gradle, no Java and no Kotlin: `android:hasCode="false"` starts
`android.app.NativeActivity`, which loads one `arm64-v8a` shared library built by Blood.
The Linux build is a thin `ui.run("Set Practice", 411, 860, state, setui.draw, setui.on)`
around the same `draw`/`on` functions.

- **Blood side (`set_core`).** The whole UI is a `draw(State, ui.View<Msg>)` function and
  an `on(State, Msg, ui.Cmds<Msg>)` update function. Layout uses `pkg/ui` boxes, styles,
  gradients and shadows.
- **How symbols are drawn.** The `ui` canvas has no "fill this path" primitive (it draws
  anti-aliased strokes and un-antialiased triangles), so symbols do not use it: each
  shape × shading is a real SVG document (solid = one filled `<path>`, open = stroked
  `<path>`, striped = outline `<path>` plus `<line>`s inside). At startup `pkg/svg`
  rasterises 9 white masks with analytic anti-aliasing; they are tinted into the three
  symbol colours and uploaded once as 27 RGBA textures (160×100) through the host image
  store. Each symbol is then a single `v.image` quad — true filled shapes, no scanline
  tricks, and 24 image quads instead of ~1000 stroke instances on a busy board.
- **Android side (`set_android`).** `ui.android.Surface` turns the scene into draw lists;
  Blood's C23 host in `app/android/host/` runs the `ANativeActivity` loop, renders with
  Vulkan 1.1 (SwiftShader on the emulator, any Android GPU on a phone) and shapes text
  through Android's `Paint`/`Typeface` over JNI. The host calls four Blood exports:
  `blood_android_open`, `blood_android_event`, `blood_android_snapshot` and
  `blood_android_close`. State lives in a `std.hot` box keyed by the returned handle.
  The vendored `native_activity.c` adds one local patch over Blood 0.0.26: after window
  configuration (and on focus/content-rect changes) it reads
  `WindowInsets` + `DisplayCutout` over JNI and sends the top/bottom safe-area insets to
  Blood as event kind 200, which updates the padding in `setui.State`.

## Native Linux preview

The Linux build exists so the UI can be run, screenshotted and iterated on without a
phone. Requirements: Clang 19, a Vulkan driver, `libharfbuzz-dev` and the other `ui`
Linux development packages (Wayland, XCB, xkbcommon, FreeType, Fontconfig), and the
wgpu-native v29 **static** archive under `/usr/local`:

```sh
sudo apt-get install -y clang-19 libharfbuzz-dev libfreetype-dev libfontconfig1-dev \
  libwayland-dev libxcb1-dev libxcb-randr0-dev libxkbcommon-dev libdbus-1-dev libx11-dev
curl -fsSL -o /tmp/wgpu.zip \
  https://github.com/gfx-rs/wgpu-native/releases/download/v29.0.1.1/wgpu-linux-x86_64-release.zip
unzip -q /tmp/wgpu.zip 'include/*' 'lib/libwgpu_native.a' -d /tmp/wgpu
sudo cp -r /tmp/wgpu/include/webgpu /usr/local/include/
sudo cp /tmp/wgpu/lib/libwgpu_native.a /usr/local/lib/

BLOOD_CC="$PWD/scripts/linux-clang" blood build set_linux.main -o build/set-linux
./build/set-linux                                         # interactive window
./build/set-linux --headless-render out.png --frames 2    # offscreen PNG (Vulkan / lavapipe)
./build/set-linux --demo hint --headless-render hint.png --frames 2
```

`--demo` accepts `fresh` (default), `picked`, `invalid`, `hint` and `over`. Install only
the static archive (no `libwgpu_native.so` in `/usr/local/lib`): the `ui` package links
`-lwgpu_native`, so a shared library beside the archive would be preferred and the
binary would then need it at run time.

## CI and releases

`.github/workflows/android.yml` runs on every push and pull request:

- **`android` job:** installs JDK 17, Android SDK `platforms;android-34` +
  `build-tools;35.0.0`, NDK r27c and the pinned Blood 0.0.26 release archive (checksum
  verified); runs `blood pkg fetch`, `blood check`, `blood lint` and `blood test`
  (24 tests); builds `libset.so` and packages the APK with `scripts/build-apk.sh`;
  uploads the `set-practice-apk` artifact.
- **`linux` job:** installs Clang 19, HarfBuzz and the other `ui` development packages,
  the wgpu-native v29 static archive, lavapipe and Blood 0.0.26; builds the single-file
  `set-practice-linux-x86_64`; checks it has no `libwgpu_native.so` dependency and
  smoke-tests it with an offscreen render; uploads the `set-practice-linux` artifact.
- **`publish` job:** on pushes to `main` or `v*` tags it attaches both artifacts to a
  release.

Publishing:

- **Push to `main`** updates the `continuous` prerelease with a fresh
  `set-practice.apk` and `set-practice-linux-x86_64`.
- **Push a `v*` tag** (for example `v0.1.2`) creates a GitHub Release with both files
  attached and generated notes.

Signing: the APK step uses Android keystore secrets `ANDROID_KEYSTORE_BASE64` (base64 of
a JKS/PKCS12 keystore with alias `release`) and `ANDROID_KEYSTORE_PASSWORD` when they are
set, so release updates share one signing key. Without them it falls back to a throwaway
debug key generated per build.

## Build from source

Android prerequisites:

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
blood test     # 24 tests, all on the host, no Android tools or GPU needed
blood check
blood lint     # 0 findings
```

`core/game_tests.blood` checks the rules exhaustively (each pair of cards has one
completion; greedy play uses the whole deck and terminates) and simulates 300 random
moves. `core/ui_tests.blood` drives the real `ui.Scene` with `ui.FakeShell` and
`ui.OutlineText`: it lays out a phone-sized frame, taps cards and buttons by their
presented coordinates, advances timers, plays a game to the end, restarts from the
game-over panel, checks the grid fit and safe-area padding, checks the generated symbol
SVGs, and round-trips the snapshot (clearing runtime image ids).

## Blood on Android: how viable is it?

Short version: for a small app like this it works, and once the pieces are in place it
is quick — the whole APK rebuilds in about 2 seconds warm, the app is a single 1.3 MB
native library, and the same UI code renders natively on Linux for previews and tests.
The road there has a few potholes worth knowing about.

**What worked well**

- `pkg/ui` is a real retained UI kit: flex-like layout, styles, text measurement, touch
  routing, timers, animations, accessibility. The same `draw`/`on` code runs in headless
  tests (`ui.FakeShell` + `ui.OutlineText`) in milliseconds and in a native Linux
  wgpu window via `ui.run` — no changes to `core/` were needed to go cross-platform.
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
- **The host is copied and locally patched.** Six C files and five headers from Blood's
  `pkg/ui` must be vendored into the app (the `ui.android` README lists them), and there
  is no APK command in the toolchain — `scripts/build-apk.sh` fills that gap. The vendored
  host ignores safe-area insets upstream (issue #8440), so this repo patches
  `native_activity.c` to dispatch them (event kind 200).
- **Linux `ui` native build needs extra setup.** The `ui` package refuses C includes
  outside an external package's root, so the wgpu-native headers must sit in
  `/usr/local/include` (a system header root) and only the static archive should be in
  `/usr/local/lib` to get a self-contained binary; the `ui` package then detects the
  optional Linux libraries through `__has_include`. The repo's `scripts/linux-clang`
  wrapper sets `UI_LINUX_HAS_WGPU=1`.
- **Android target is `arm64` only (API 28+).** No `x86_64`, no `staticlib`; tracked
  upstream as blood#335 (`android-x64`). Running an `arm64` system image under TCG on an
  x86_64 host without KVM did not boot reliably, so the first device run was on a real
  phone (which worked on the first try).
- **No filled-path drawing on the `ui` canvas.** `v.canvas` only draws anti-aliased
  strokes and flat triangles, so solid fills need either jagged triangles or a raster
  image. `pkg/svg` + the host image store solve it cleanly, but the app has to upload
  its own textures (Android supplies the host handle in `blood_android_event`; the
  Linux entry point opens a `Window` itself to get one).
- **Few complete examples.** The `ui.android` docs and the 1,400-line test file are the
  main reference for the four export signatures; the API is discoverable from source, but
  there is no minimal end-to-end Android sample in the Blood repository.

## Licence and credits

The game and app code in this repository are MIT licensed (see `LICENSE`).
`app/android/host/`, `app/android/AndroidApp.h` and the `ui_host_abi*.h`, `ui_clips.h`,
`ui_icons.h` and `mac/ui_types.h` headers are from [anomalyco/blood](https://github.com/anomalyco/blood)
under the MIT licence (see `app/android/BLOOD-LICENSE`); `app/android/host/native_activity.c`
carries a small local patch for safe-area insets. The app is built with Blood's `ui`,
`ui.tokens`, `ui.android` and `motion` packages, fetched at tag `v0.0.26` (pinned in
`package.lock`).
