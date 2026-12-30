# Set Practice

The card game **Set** for Android and Linux, written in [Blood](https://github.com/anomalyco/blood) (0.0.26).

Find three cards on which every attribute — shape, colour, shading and count — is either
the same on all three cards or different on all three. The app is a practice table: it
keeps score, times you, counts mistakes and can highlight a set when you are stuck.

**Download:** [Android APK](https://github.com/paperbenni-bot/blood-set/releases/latest/download/set-practice.apk)
· [Linux x86_64 binary](https://github.com/paperbenni-bot/blood-set/releases/latest/download/set-practice-linux-x86_64)
· [Releases](https://github.com/paperbenni-bot/blood-set/releases)
· [Continuous build from `main`](https://github.com/paperbenni-bot/blood-set/releases/tag/continuous)
· [Web status page (GitHub Pages)](https://paperbenni-bot.github.io/blood-set/)

> Status: v0.8.0. The game rules and UI are covered by 43 host tests (`blood test`), CI
> builds and publishes the Android APK and Linux binary, and deploy the web page. The
> Android UI was verified on a physical phone in v0.1.1/v0.1.2; the v0.2.0+ updater path
> (Android Java shim, PackageInstaller) compiles and packages in CI but has not been
> exercised on a phone here. The Linux updater is tested end to end under Xvfb.

## Screenshots

<p align="center">
  <img src="screenshots/home.png" width="30%" alt="Home menu with Full game, Find the third, Multiplayer and Check for updates">
  &nbsp;
  <img src="screenshots/setup.png" width="30%" alt="Multiplayer setup: editable player list with Add player and Start game">
  &nbsp;
  <img src="screenshots/multi.png" width="30%" alt="Multiplayer game with player scores under the compact stats bar">
</p>
<p align="center">
  <img src="screenshots/game.png" width="23%" alt="Full game: compact stats bar with separators, deck board">
  &nbsp;
  <img src="screenshots/who.png" width="23%" alt="Full-screen player zones asking who found the set">
  &nbsp;
  <img src="screenshots/wrong.png" width="23%" alt="Wrong set animation before the who-picked-it zones open">
  &nbsp;
  <img src="screenshots/third.png" width="23%" alt="Find the third: two given cards and six options">
</p>
<p align="center">
  <img src="screenshots/third-hint.png" width="30%" alt="Find-the-third hint rules out one wrong option">
  &nbsp;
  <img src="screenshots/hint.png" width="30%" alt="First hint in Full game: one card outlined in blue">
  &nbsp;
  <img src="screenshots/picked.png" width="30%" alt="Two cards picked, outlined in gold">
</p>
<p align="center">
  <img src="screenshots/invalid.png" width="30%" alt="A wrong triple turns red">
  &nbsp;
  <img src="screenshots/confirm.png" width="30%" alt="New Game confirmation popup">
  &nbsp;
  <img src="screenshots/game-over.png" width="30%" alt="Game over panel with the final stats">
</p>
<p align="center">
  <img src="screenshots/update.png" width="40%" alt="Update banner at the top with an Install button">
</p>

These renders come from the native Linux build of the same `setui` screen
(`./build/set-linux --headless-render ...`, 2× scale = 822×1720), so they show the exact
layout and drawing code that ships in the Android APK. The states are produced by
`--demo <state>` through the same update/pick code (`home`, `setup`, `multi`, `who`,
`who_wrong`, `wrong`, `fresh`, `third`, `third_hint`, `picked`, `hint`, `invalid`,
`confirm`, `over`, `update`).

## What it does

- **Full 81-card deck.** 12 cards face up; when the table has no set, 3 more are dealt
  automatically. Found sets are replaced from the deck, and the game ends when the deck
  is empty and no set is left.
- **Set rules in the type system.** A card is a base-3 code: shape (diamond, oval,
  squiggle), colour (red, green, purple), shading (solid, striped, open), count (1–3).
  Three cards form a set when every attribute sums to 0 mod 3.
- **Home menu and practice modes.** The app opens on a home menu with three modes:
  **Full game** (the 81-card table below), **Find the third** (two cards of a set are
  given; pick the one completing card from six options — correct answers advance to a
  fresh pair, wrong picks count a miss and clear; endless practice) and **Multiplayer**
  (local shared-table play, below). More modes can be added as further `MODE_*` constants
  and home cards.
- **Multiplayer (2–6 players, shared table).** Choosing Multiplayer opens a setup screen
  first: edit each player's name in a real text field (with IME/caret/undo support),
  add players (up to 6) or remove them (minimum 2). Start game opens the full 81-card
  board; a compact strip under the stats shows each player's colour dot, name and set
  count. There are no fixed turns: whoever spots a set taps the three cards. When the set
  is found, the **entire screen becomes the attribution hitbox**: it is tiled into huge
  player zones (full-width bands for 2–3 players, 2×2 for four, 2×3 for five–six), each
  showing the player’s colour, name and score, and **tapping anywhere inside a zone**
  awards the point — quick to hit with the phone lying flat on the table. Only then does
  the result flash / extra cards show. On the final set, the game-over panel waits for
  that attribution too.
  **Wrong triples are penalized the same way:** first the board plays a ~0.9 s mistake
  animation — the three cards snap red, shrink and tilt in alternating directions with a
  POP spring while the status says “Wrong set!” — and only then do the full-screen zones
  ask “WHO PICKED IT?”. Tapping your zone subtracts one point from your score (signed,
  so it can go negative), clears the wrong selection, flashes “Wrong set — −1 for
  <name>” and ticks the total MISSES counter. New Game and Play Again reset all player
  scores but keep the roster; hints, misses and the clock are table-wide.
- **Mobile text entry for names.** On Android, tapping a player-name field focuses the
  Blood field and opens the system keyboard through a small Java IME bridge
  (`ImeBridge.java`, a hidden real `EditText`/`InputConnection` attached to the activity
  decor). The bridge streams UTF-8 text changes back to the focused Blood field as event
  202; Blood still draws the field and owns the name value (12-character limit), and the
  activity uses `adjustResize`. This exists because the vendored `NativeActivity` host
  has no `InputConnection` of its own.
- **Leaving asks too.** The back/menu button in the game (and system Back / Escape on
  Android and Linux) opens the same kind of confirmation, “Leave this game? — Stay /
  Leave”, so an in-progress round is never discarded silently. A finished game has no
  progress to lose, so Back from the game-over panel returns to the menu directly. On the
  home menu, unhandled system Back exits the app.
- **Compact top bar.** In-game there is no persistent title header: one slim row has the
  menu button and four stats separated by thin dividers instead of individual chips/cards,
  freeing ~60 pt of vertical space for cards.
- **Rolling clock.** The time stat is a fixed-width `MM:SS` display whose changed digits
  roll vertically on a clipped wheel (old digit slides up and out, new digit slides up
  from below with a soft edge fade) and settles with an ease-out curve; reduced-motion
  snaps the values.
- **Practice feedback.** Sets found, misses, hints used and elapsed time; a wrong triple
  turns red and clears after 800 ms; a found set flashes a banner (and tells you when
  three extra cards were dealt).
- **Hints nudge instead of solving.** In **Full game** hints are progressive: the first
  press outlines just one card of a set (status: “one blue card is part of a set”), the
  second press adds the second card, and the third press reveals the set — the hint level
  stays with that board until a set is found. In **Find the third** a hint rules out one
  wrong option at a time (faded card with an ×; tapping it does nothing), leaving the
  player to finish the deduction.
- **New Game asks first.** The New Game button opens a confirmation panel ("Start a new
  game?" — Cancel / New Game) so an accidental tap does not wipe the round; Play Again on
  the game-over panel still starts immediately.
- **Manual update check.** The home menu has a **Check for updates** button with a
  refresh icon. It starts an immediate background check (not just the automatic startup
  check) and reports through the update banner: “Checking for updates…”, then either the
  normal **Update … ready → Install** banner for a newer release, **“You're up to date”**
  or **“Update check failed”** (dismissable ×). Linux writes a request for its long-lived
  updater worker and polls the status file; Android calls the Java `manualCheck` shim and
  receives the result as event 201.
- **Consistent icons.** Menu/back, mode cards, multiplayer controls, Hint, New Game,
  Install, dismiss, refresh and Play Again use a vendored subset of
  [Lucide](https://lucide.dev) (ISC License): clean 24×24 line icons rasterised at build
  time into tinted textures — no more ad-hoc chevrons and × text glyphs.
- **Animations from Blood's `pkg/motion`.** Cards fade/slide in when dealt and pop to
  1.04× when selected or 0.96× on a mistake; replacement cards keyed by card code pop in;
  the status line and game-over panel fade/slide in; buttons and the update banner use
  spring transitions (reduced-motion settings snap geometry as usual).
- **No dead ends.** A game-over panel shows the final stats and a Play Again button.
- **Safe areas on notched phones.** The Android host reports the status bar, display
  cutout and navigation bar insets to the app, which pads the header and footer so the
  title stays clear of a camera notch (and the buttons stay above the gesture bar).
- **Survives rotation and process death.** The game is serialised to JSON for Android's
  instance-state snapshot and restored on open.
- **Auto-updater.** A small hint appears at the top when a newer GitHub release exists;
  the update downloads in the background and its **Install** button installs it:
  - **Linux:** the new `set-practice-linux-x86_64` is written over the running executable
    (atomic rename, mode 0755) and the app restarts itself.
  - **Android:** the signed `set-practice.apk` is downloaded into the app cache and handed
    to `PackageInstaller`; first use asks for Android's "install unknown apps" permission
    and then shows the system install dialog.
  - **Web:** no updater (the page is static).

## Install

**Android.** The APK is `arm64-v8a` only (every phone since roughly 2016) and needs
Android 9 (API 28) or newer with Vulkan 1.1. Download `set-practice.apk` from the
[latest release](https://github.com/paperbenni-bot/blood-set/releases/latest) and open it
on the phone (allow installing unknown apps), or:

```sh
adb install -r set-practice.apk
adb shell am start -n io.github.paperbennibot.set/android.app.NativeActivity
```

The app requests `INTERNET` (release check/download) and `REQUEST_INSTALL_PACKAGES`
(installing an update). The game is a `NativeActivity` plus one native library; the only
Java code is the small updater shim (`UpdateBridge`/`UpdateReceiver`) compiled into
`classes.dex` to talk to `HttpURLConnection`, `org.json` and `PackageInstaller`.

**Linux x86_64.** `set-practice-linux-x86_64` is a single self-contained executable
(wgpu-native and the Blood runtime are linked in; it needs a Vulkan driver and the usual
desktop libraries: Wayland/X11, xkbcommon, FreeType, HarfBuzz, Fontconfig):

```sh
chmod +x set-practice-linux-x86_64
./set-practice-linux-x86_64                     # window (X11 or Wayland)
./set-practice-linux-x86_64 --headless-render out.png --frames 2
```

The Linux updater writes its status/download to `$XDG_CACHE_HOME/set-practice` (usually
`~/.cache/set-practice`). Installing over a system-wide binary needs write permission;
otherwise the banner reports that the update failed. `SET_PRACTICE_UPDATE_API` can point
the checker at a mirror or local test server.

## Web: what is possible in Blood today

The browser page at [paperbenni-bot.github.io/blood-set](https://paperbenni-bot.github.io/blood-set/)
is built from this repo by the `web` CI job.

**The browser frontend is missing, by design, because Blood 0.0.26 cannot do it yet.**
Blood compiles to WebAssembly, but it has no native browser host: no DOM, canvas, input
or WebGPU bindings in Blood itself. Drawing and touching the game would require a
JavaScript/DOM host, and this project deliberately ships **no JS/DOM frontend**. So the
board, touch input and rendering are not available on the web until Blood gains a native
browser backend; the page says so plainly.

What does run there is the shared **Blood game logic** — the same `setgame` rules source
as the Android and Linux builds — compiled to a 32 KB `set-practice.wasm`
(`web/main.blood`, headless ABI: `start` self-check, `new_game`, `close_game`, `restart`,
`board`, `selected`, `pick`, `hint`, `stats`). The only script on the page is
`web/static/start.js` (~20 lines), the minimal shell that loads the wasm module, runs its
initializers, calls `start()` and updates the status text. There are no vendored JS UI
libraries, no DOM game elements and no JS game logic. When Blood can draw and route input
on the web, this `set_core` UI can be wired to a real Blood browser host.

## How it is built

```
core/                    set_core — pure Blood, no FFI, host-testable
  game.blood             card encoding, set rule, deck, pick/hint/deal logic
  game_tests.blood       13 unit tests (rules, deck, random play-out, restarts, find-third)
  state.blood            State, Msg, update (modes, confirmation, clock), snapshot/restore
  theme.blood            colours, fonts and text styles
  layout.blood           grid fitting, clock digits/progress, status text/token, banner visibility
  view.blood             header, stats, cards, board, footer, update banner, game over
  symbols.blood          SVG symbol definitions + decode baked masks into 27 GPU textures
  symbol_masks.blood     generated by tools/masks: 9 base64 alpha masks (no runtime SVG)
  icons.blood            Lucide icon slots, tints and mask -> texture upload
  icon_masks.blood       generated by tools/icons: 13 base64 alpha masks (64×64)
  updater.blood          pure release-tag parsing and version comparison
  ui_tests.blood         27 headless UI tests (real scene, fake shell + text)
  updater_tests.blood    3 updater/version tests
tools/masks/             build-time generator: set symbols -> pkg/svg -> base64 masks
tools/icons/             build-time generator: Lucide icons -> pkg/svg -> base64 masks
third_party/lucide/      Lucide ISC License text
web/                     set_web — shared game rules compiled to wasm32-unknown-unknown
  main.blood             headless wasm ABI + start() self-check
  static/index.html      page that declares the missing browser frontend
  static/start.js        the only script: minimal shell to start the wasm module
app/                     set_android — the Android NativeActivity package
  main.blood             AndroidApp.h exports + updater check/install hooks on top of ui.android
  package.blood          ffi link: Blood ui deps + the C23 host sources
  AndroidManifest.xml, res/   manifest (permissions, receiver) and adaptive icon
  android/               AndroidApp.h + host/ from Blood 0.0.26 (MIT), locally patched
                         (safe-area insets + updater bridge); see HOST_PATCH.md
  android/java/          small Java host shims: updater (GitHub + PackageInstaller) and IME bridge
  ui_host_abi.h etc.     Blood ui host headers (MIT)
linux/                   set_linux — native desktop window + background auto-updater
  main.blood             window loop, 500 ms tick, background updater worker, install/restart
  updater.blood          GitHub release check, manual-check requests, download, replace, respawn
scripts/build-apk.sh     Blood cdylib + javac/d8 -> aapt2 -> zipalign -> apksigner
scripts/build-web.sh     Blood wasm cdylib + static shell -> dist/web/
scripts/gen-symbol-masks.sh   regenerate core/symbol_masks.blood (needs pkg/svg)
scripts/gen-icon-masks.sh     regenerate core/icon_masks.blood (needs pkg/svg)
scripts/linux-clang      BLOOD_CC wrapper that enables the wgpu-native renderer
screenshots/             offscreen renders of the game states (see above)
.github/workflows/android.yml   CI: test, build APK + Linux + web, publish releases, deploy Pages
```

- **Blood side (`set_core`).** The whole UI is a `draw(State, ui.View<Msg>)` function and
  an `on(State, Msg, ui.Cmds<Msg>)` update function, split into state, theme, layout and
  view modules. Layout uses `pkg/ui` boxes, styles, gradients, shadows and `pkg/motion`
  springs.
- **Symbols without runtime SVG.** Each shape × shading is a real SVG document (solid =
  one filled `<path>`, open = stroked `<path>`, striped = outline `<path>` plus `<line>`s
  inside). `tools/masks` rasterises the 9 white masks once at build time with `pkg/svg`
  and writes the alpha channels as base64 constants into `core/symbol_masks.blood`.
  At startup the app only base64-decodes those masks, tints them into the three symbol
  colours and uploads 27 RGBA textures (160×100) through the host image store. Each
  symbol is a single `v.image` quad; the runtime no longer carries the SVG/XPath
  rasteriser. A native Linux `--headless-render` startup dropped from ~0.45 s to ~0.28 s
  (current binary includes the HTTP/TLS updater, still ~0.30 s).
- **Android side (`set_android`).** `ui.android.Surface` turns the scene into draw lists;
  Blood's C23 host in `app/android/host/` runs the `ANativeActivity` loop, renders with
  Vulkan 1.1 (SwiftShader on the emulator, any Android GPU on a phone) and shapes text
  through Android's `Paint`/`Typeface` over JNI. The host calls four Blood exports:
  `blood_android_open`, `blood_android_event`, `blood_android_snapshot` and
  `blood_android_close`. State lives in a `std.hot` box keyed by the returned handle.
  The vendored `native_activity.c` carries local patches over Blood 0.0.26: safe-area
  insets (`WindowInsets` + `DisplayCutout` over JNI, event kind 200) and the updater
  bridge (event kind 201 plus JNI calls into `UpdateBridge`, with one exported Blood JNI
  wrapper so the symbol survives the cdylib export allowlist).
- **Updaters.** Shared banner state, messages (`DismissUpdate`, `InstallUpdate`) and UI
  live in `set_core`. Linux runs the checker/downloader in a background task
  (`pkg/http`+TLS over a `fork` inside a `scope`), polls a small status file on ticks and
  performs install/restart from Blood. Android lets the Java shim do the network and
  PackageInstaller work and reports stages back through event 201; the game remains
  entirely in Blood.

## Native Linux preview

The Linux build exists so the UI can be run, screenshotted and iterated on without a
phone, and it is a supported target with its own updater. Requirements: Clang 19, a Vulkan
driver, `libharfbuzz-dev` and the other `ui` Linux development packages (Wayland, XCB,
xkbcommon, FreeType, Fontconfig), and the wgpu-native v29 **static** archive under
`/usr/local`:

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

`--demo` accepts `home`, `setup`, `multi`, `who`, `who_wrong`, `wrong`, `fresh`
(default), `third`, `third_hint`, `picked`, `invalid`, `hint`, `over`, `confirm`,
`update`, `checking` and `uptodate`. A normal interactive launch opens the home menu; headless renders skip the
updater and are deterministic. Install only the static archive
(no `libwgpu_native.so` in `/usr/local/lib`): the `ui` package links `-lwgpu_native`, so a
shared library beside the archive would be preferred and the binary would then need it at
run time.

## Web build

Needs Blood 0.0.26 and LLVM 19's `wasm-ld` (`apt-get install lld-19`; or set
`BLOOD_WASM_LD`):

```sh
./scripts/build-web.sh
# -> dist/web/{index.html,start.js,set-practice.wasm}
python3 -m http.server --directory dist/web 8000
```

`scripts/build-web.sh` runs `blood build set_web --cdylib --target wasm32-unknown-unknown`
and copies the static shell. The wasm module has no imports; `start()` runs a deterministic
rules self-check in Wasm, and the game-logic exports are documented at the top of
`web/main.blood`.

## CI and releases

`.github/workflows/android.yml` runs on every push and pull request:

- **`android` job:** installs JDK 17, Android SDK `platforms;android-34` +
  `build-tools;35.0.0`, NDK r27c and the pinned Blood 0.0.26 release archive (checksum
  verified); runs `blood pkg fetch`, `blood check`, `blood lint` and `blood test`
  (43 tests); builds `libset.so` + the Java host shims and packages the APK with
  `scripts/build-apk.sh`; uploads the `set-practice-apk` artifact.
- **`linux` job:** installs Clang 19, HarfBuzz and the other `ui` development packages,
  the wgpu-native v29 static archive, lavapipe and Blood 0.0.26; builds the single-file
  `set-practice-linux-x86_64`; checks it has no `libwgpu_native.so` dependency and
  smoke-tests it with an offscreen render; uploads the `set-practice-linux` artifact.
- **`web` job:** installs `lld-19` and Blood 0.0.26, builds the wasm module with
  `scripts/build-web.sh`, smoke-tests the self-check/ABI with Node, and on `main` uploads
  `dist/web` as the GitHub Pages artifact.
- **`deploy-pages` job:** on pushes to `main`, deploys that artifact to GitHub Pages
  (`https://paperbenni-bot.github.io/blood-set/`; Pages uses the workflow build type).
- **`publish` job:** on pushes to `main` or `v*` tags it attaches both native artifacts to
  a release.

Publishing:

- **Push to `main`** updates the `continuous` prerelease with a fresh
  `set-practice.apk` and `set-practice-linux-x86_64`.
- **Push a `v*` tag** (for example `v0.8.0`) creates a GitHub Release with both files
  attached and generated notes.

Signing: the APK step uses Android keystore secrets `ANDROID_KEYSTORE_BASE64` (base64 of
a JKS/PKCS12 keystore with alias `release`) and `ANDROID_KEYSTORE_PASSWORD` when they are
set, so release updates share one signing key (required for the Android updater to be able
to install an update over the current app). Without them it falls back to a throwaway debug
key generated per build.

## Build from source

Android prerequisites:

- Blood **0.0.26** on `PATH` (`blood --version`); the release archive includes `std-store`
- Android SDK with `platforms;android-34` and `build-tools;35.0.0` (`ANDROID_HOME`)
- Android NDK r27 or newer (`ANDROID_NDK_HOME`)
- a JDK with `javac` and `keytool`, and `zip`

```sh
export ANDROID_HOME="$HOME/Android/Sdk"
export ANDROID_NDK_HOME="$HOME/Android/Sdk/ndk/27.2.12479018"
./scripts/build-apk.sh
# -> build/set-practice.apk
```

The script cross-compiles the cdylib with
`blood build setapp.main --release --emit cdylib --target android-arm64`, compiles the two
updater Java classes with `javac` and `d8` into `classes.dex`, then packages and signs the
APK with `aapt2`, `zipalign -P 16` and `apksigner`. It points `BLOOD_CC` at the NDK's
`aarch64-linux-android28-clang` so the C23 host is compiled with the NDK sysroot. Set
`SIGNING_KEYSTORE` and `SIGNING_PASSWORD` to sign with your own key.

## Tests

```sh
blood test     # 43 tests, all on the host, no Android tools or GPU needed
blood check
blood lint     # 0 findings
```

`core/game_tests.blood` checks the rules exhaustively (each pair of cards has one
completion; greedy play uses the whole deck and terminates) and simulates 300 random
moves. `core/ui_tests.blood` drives the real `ui.Scene` with `ui.FakeShell` and
`ui.OutlineText`: it lays out a phone-sized frame, taps cards and buttons by their
presented coordinates, advances timers, plays a game to the end, restarts from the
game-over panel, checks the grid fit and safe-area padding, checks the generated symbol
SVGs, checks the update banner/install/dismiss flow and that selecting a card animates
(`wants_frame_now()`), exercises the home menu, all modes, the find-the-third mistake/
progressive-hint/correct flow, the full-game 1→2→3 card hint stages, the New Game and
Leave confirmation cancel/confirm paths (including Escape/Back), the multiplayer setup
(add/remove/edit player fields, start), who-found/wrong-triple attribution (full-screen
zone grid, corner taps, the mistake animation delay before zones open, negative scores,
a full game to the end with per-player totals and Play Again resetting scores, IME name
bytes), the manual update-check
checking/up-to-date/failed states and
poll timer, and verifies that a clock second change paints two rolling digit faces with
edge fade and requests roll frames, and round-trips the snapshot (clearing runtime
image/icon ids/updater state).
`core/updater_tests.blood` covers release-tag parsing, version comparison and updater
report transitions.

The Linux updater was also exercised manually end to end: a local test server advertised
a newer release, the app downloaded the fake asset in the background, the banner appeared,
clicking **Install** replaced the executable atomically, the old process quit and the new
one launched.

## Blood 0.0.26 notes

Short version: for a small app like this it works, and once the pieces are in place it
is quick — the whole APK rebuilds in a few seconds warm, the app is one ~1.5 MB native
library, and the same UI code renders natively on Linux for previews and tests. The road
there has a few potholes worth knowing about.

**What worked well**

- `pkg/ui` is a real retained UI kit: flex-like layout, styles, text measurement, touch
  routing, timers, animations, accessibility. The same `draw`/`on` code runs in headless
  tests (`ui.FakeShell` + `ui.OutlineText`) in milliseconds and in a native Linux
  wgpu window — no changes to `core/` were needed to go cross-platform.
- `pkg/motion` springs drive card selection/error pops, replacement-card entrances, the
  status line and the game-over panel/banner; tests can assert that a pick requests an
  animation frame.
- Cross-compiling to `android-arm64` is a single flag; the compiler found the NDK through
  `ANDROID_NDK_HOME` and produced a proper 16 KiB-aligned ELF with `SONAME` and only
  `libc.so`/`libm.so`/`libdl.so` as dependencies.
- `ui.android` (surface driver) + the C23 host + Vulkan renderer are complete enough for
  a production-shaped app: zero-Java game UI, hardware text shaping through Android's
  fonts, IME/Back handling and instance-state snapshots.
- `std.hot.box_new` / `try_with_box_mut` / `try_box_drop` are a clean pattern for C-ABI
  handles; `@derive(std.Json)` handled the snapshot with no extra code.
- `pkg/svg` works well as a *build-time* rasteriser (`tools/masks`); moving it out of the
  app removed the SVG/XPath dependency from the runtime and cut Linux startup time.
- `pkg/http` + TLS (Blood's pre-alpha pure-Blood HTTP client) fetched the GitHub API and
  followed the release-asset redirect; Linux gets a self-contained updater with no curl
  dependency. It adds ~1.6 MB to the binary and the package carries an upstream
  pre-alpha/unaudited warning.
- `std.tasks` scopes/`fork`, `ui.Cmds.quit`, `std.os.replace_file_bytes_with_mode` and
  `std.sys.spawn_io(...).detach()` covered the whole Linux check/download/replace/restart
  flow in Blood.

**Rough edges we hit**

- **No browser host in Blood.** `ui.web` is a Blood surface adapter plus ~120 KB of
  JavaScript renderer/DOM host; there is no native Blood browser drawing/input layer.
  Without a JS/DOM frontend, web rendering is simply not possible in 0.0.26, so this repo
  ships only a headless wasm rules module and a minimal JS shell and says so on the page.
- **`pkg/http` at 0.0.26 needs redirect handling and a large body cap.** `ClientFetch` is
  single-hop, so the updater uses `execute_with_redirects`; the default 8 MiB response cap
  is smaller than the ~8.8 MB Linux binary, so the asset request raises it explicitly.
- **`/proc/self/exe` after an update.** Once the running executable is atomically replaced,
  `std.os.self_path()` resolves to `<path> (deleted)`, so the Linux app resolves its path
  at startup and keeps it for the post-install restart.
- **`BLOOD_CC` overrides NDK discovery.** A shell exported `BLOOD_CC=clang-19` made Blood
  compile the Android C sources with the host clang and fail with a host-header error
  instead of falling back to the NDK. The build script points `BLOOD_CC` at the NDK's
  `aarch64-linux-android28-clang` explicitly.
- **The host is copied and locally patched.** Six C files and five headers from Blood's
  `pkg/ui` must be vendored into the app (the `ui.android` README lists them), and there
  is no APK command in the toolchain — `scripts/build-apk.sh` fills that gap. The vendored
  host ignores safe-area insets upstream (issue #8440), so this repo patches
  `native_activity.c` to dispatch them (event kind 200) and adds the updater bridge
  (event kind 201; see `app/android/HOST_PATCH.md`).
- **cdylib export allowlist.** A JNI function defined only in the C host is hidden by
  Blood's exact ELF version script; the updater's `nativeStatus` goes through a tiny
  `@export("Java_...")` Blood wrapper so it stays in the export list.
- **NativeActivity has no InputConnection.** Blood's `ui` has text fields and a full
  Android editor protocol (`ui.android.Editor`/`View.platform_field`), but that protocol
  lives in the newer Java `BloodView` host; the vendored C23 `NativeActivity` host only
  toggles IME visibility and exposes no editor overlay. Moreover, a `cdylib` must pass a
  non-zero editor budget to `Surface.requests` for `REQ_WANTS_KEYBOARD` to be set. For
  the player-name fields here a small `ImeBridge.java` attaches a hidden `EditText`
  (real `InputConnection`), opens the system keyboard and streams UTF-8 text back to the
  focused Blood field; `NativeActivity` plus `windowSoftInputMode="adjustResize"` keeps
  the window usable while typing.
- **Linux `ui` native build needs extra setup.** The `ui` package refuses C includes
  outside an external package's root, so the wgpu-native headers must sit in
  `/usr/local/include` (a system header root) and only the static archive should be in
  `/usr/local/lib` to get a self-contained binary; the `ui` package then detects the
  optional Linux libraries through `__has_include`. The repo's `scripts/linux-clang`
  wrapper sets `UI_LINUX_HAS_WGPU=1`.
- **Android target is `arm64` only (API 28+).** No `x86_64`, no `staticlib`; tracked
  upstream as blood#335 (`android-x64`). Running an `arm64` system image under TCG on an
  x86_64 host without KVM did not boot reliably, so device runs happen on a real phone.
- **No filled-path drawing on the `ui` canvas.** `v.canvas` only draws anti-aliased
  strokes and flat triangles, so solid fills need either jagged triangles or a raster
  image. `pkg/svg` at build time + the host image store solve it cleanly, but the app has
  to upload its own textures (Android supplies the host handle in `blood_android_event`;
  the Linux entry point opens a `Window` itself to get one).
- **Icons: no bundled open-source set.** Blood's `v.icon` draws native SF Symbols on
  Apple, file/app icons or emoji, and on Linux/Android falls back to a small built-in
  Unicode map (`ui_icons.h`, about 90 SF-Symbol names → glyphs such as `×` and `◂`) — not
  a polished cross-platform icon set. For consistent icons here we vendor the thirteen
  Lucide icons we use (chevron-left/right, x, lightbulb, rotate-ccw, refresh-cw,
  download, layout-grid, puzzle, users, plus, play, trash) under the ISC License and
  rasterise them at build time with
  `pkg/svg` into the same texture pipeline as the card symbols. Other open sets (Material
  Symbols, Phosphor, Tabler) would work the same way with their own licenses.
- **Few complete examples.** The `ui.android` docs and the 1,400-line test file are the
  main reference for the four export signatures; the API is discoverable from source, but
  there is no minimal end-to-end Android sample in the Blood repository.

## Licence and credits

The game and app code in this repository are MIT licensed (see `LICENSE`).
`app/android/host/`, `app/android/AndroidApp.h` and the `ui_host_abi*.h`, `ui_clips.h`,
`ui_icons.h` and `mac/ui_types.h` headers are from [anomalyco/blood](https://github.com/anomalyco/blood)
under the MIT licence (see `app/android/BLOOD-LICENSE`); `app/android/host/native_activity.c`
carries small local patches for safe-area insets and the auto-updater bridge (documented in
`app/android/HOST_PATCH.md`). The web page shell (`web/static/`) and the Android updater
Java shim (`app/android/java/`) are original code in this repo under the same MIT licence.
The vendored icon geometry in `tools/icons/` and the generated `core/icon_masks.blood`
are from [Lucide](https://lucide.dev) under the ISC License (see `third_party/lucide/LICENSE`).
The app is built with Blood's `ui`, `ui.tokens`, `ui.android`, `motion`, `svg` (build-time
mask/icon generator) and `http` (Linux updater) packages, fetched at tag `v0.0.26`
(pinned in `package.lock`).
