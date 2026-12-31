# Set

The card game **Set** for Android and Linux, written in [Blood](https://github.com/anomalyco/blood) (0.0.28).

Find three cards on which every attribute — shape, colour, shading and count — is either
the same on all three cards or different on all three. This is the full card game: pick a
time or card limit, play solo or pass-and-play with up to six players, chase local top 10
leaderboards in solo Full game or Find the third, and get progressive hints when you are
stuck.

**Download:** [Android APK](https://github.com/paperbenni-bot/blood-set/releases/latest/download/set-practice.apk)
· [Linux x86_64 binary](https://github.com/paperbenni-bot/blood-set/releases/latest/download/set-practice-linux-x86_64)
· [Releases](https://github.com/paperbenni-bot/blood-set/releases)
· [Continuous build from `main`](https://github.com/paperbenni-bot/blood-set/releases/tag/continuous)
· [Website & downloads (GitHub Pages)](https://paperbenni-bot.github.io/blood-set/)

> Status: v0.16.0. The game rules and UI are covered by 71 host tests (`blood test`), CI
> builds and publishes the Android APK and Linux binary, and deploys the VitePress website. The
> Android UI was verified on a physical phone in v0.1.1/v0.1.2; the v0.2.0+ updater path
> (Android Java shim, PackageInstaller) compiles and packages in CI but has not been
> exercised on a phone here. The Linux updater is tested end to end under Xvfb.

## Screenshots

<p align="center">
  <img src="screenshots/home.png" width="30%" alt="Home list with Full game, Find the third, Multiplayer, Leaderboard, Check for updates and tappable Version link">
  &nbsp;
  <img src="screenshots/options.png" width="30%" alt="Game options: choose a time limit or card/puzzle count before starting">
  &nbsp;
  <img src="screenshots/leaderboard.png" width="30%" alt="Saved top 10 leaderboards with mode tabs for Find the third and Full game">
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
  <img src="screenshots/invalid.png" width="23%" alt="A wrong triple turns red">
  &nbsp;
  <img src="screenshots/confirm.png" width="23%" alt="New Game confirmation popup">
  &nbsp;
  <img src="screenshots/game-over.png" width="23%" alt="Game over panel with final stats, Play Again row, and Home and Leaderboard on a second row">
  &nbsp;
  <img src="screenshots/third-over.png" width="23%" alt="Find-the-third round over: top 10 name prompt, Play Again row, and Home and Leaderboard on a second row">
</p>
<p align="center">
  <img src="screenshots/multi-over.png" width="30%" alt="Multiplayer final standings: winner headline, ranked players with scores and set counts">
  &nbsp;
  <img src="screenshots/multi-detail.png" width="30%" alt="Multiplayer player breakdown: sets found as miniature three-card strips with points and hint labels">
</p>
<p align="center">
  <img src="screenshots/update.png" width="40%" alt="Update banner overlaid at the top with an Install button">
</p>
<p align="center">
  <img src="screenshots/landscape-home.png" width="49%" alt="Home menu in landscape: brand, actions and version on the left, mode list on the right">
  &nbsp;
  <img src="screenshots/landscape-game.png" width="49%" alt="Full game in landscape: wide card grid with compact status, Hint and New Game in one footer row">
</p>
<p align="center">
  <img src="screenshots/landscape-game-over.png" width="72%" alt="Landscape game over panel with final stats, score prompt and stacked Play Again, Home and Leaderboard buttons">
</p>

These renders come from the native Linux build of the same `setui` screen
(`./build/set-linux --headless-render ...`, 2× scale = 822×1720; add `--landscape` for
860×411 at 2×), so they show the exact layout and drawing code that ships in the Android
APK. The states are produced by `--demo <state>` through the same update/pick code
(`home`, `options`, `options_third`, `leaderboard`, `setup`, `multi`, `multi_over`,
`multi_detail`, `who`, `who_wrong`, `wrong`, `fresh`, `third`, `third_hint`, `third_over`,
`penalty`, `picked`, `hint`, `invalid`, `confirm`, `over`, `update`).

## What it does

- **Timed or card-limited rounds, chosen before you start.** Every mode goes through a
  small pre-game options screen (Multiplayer shares it with the player setup). Choose a
  time limit (2, 5 or 10 minutes) or a count limit: a 27, 54 or 81-card deck for Full game
  and Multiplayer, or 10, 20 or 30 puzzles for Find the third. Timed rounds show a
  countdown clock (`LEFT`) and fill a thin progress bar under the top bar as time passes;
  count-limited rounds keep an elapsed clock and the same progress bar fills as cards or
  puzzles are completed. Full game still deals 12 cards face up and deals 3 more when the
  table has no set; with the 81-card default the round ends when the deck is empty and no
  set is left, while timed rounds end with “Time's up!” at zero.
- **Set rules in the type system.** A card is a base-3 code: shape (diamond, oval,
  squiggle), colour (red, green, purple), shading (solid, striped, open), count (1–3).
  Three cards form a set when every attribute sums to 0 mod 3.
- **Home menu and modes.** The app opens on a home menu with three modes:
  **Full game** (the shared Set table below), **Find the third** (two cards of a set are
  given; pick the one completing card from six options, correct answers advance to a
  fresh pair, wrong picks add a miss and 5 seconds to the countdown or time race, and the
  round ends at the chosen puzzle or time limit) and **Multiplayer** (local shared-table
  play, below). The home menu also
  links to the saved **Leaderboard** and the manual update check, and shows the installed
  **Version** at the bottom so a missing update is obvious. Tapping the version opens the
  app website (`https://paperbenni-bot.github.io/blood-set/`) in the system browser. The
  mode entries, secondary links and version are anchored to the bottom of the screen for
  thumb reach, while the brand stays at the top. It is a plain list with separators rather
  than a stack of boxed cards; hovering brightens the row text instead of painting a box,
  and holding a row fades it slightly instead of drawing an outline.
- **Top 10 leaderboards for solo Full game and Find the third.** Boards are keyed by
  mode and round-length format, so equal formats (for example 5 minutes) never collide
  between modes. Find the third has six boards (2, 5 or 10 minutes; 10, 20 or 30
  puzzles) and solo Full game has six more (2, 5 or 10 minutes; 27, 54 or 81 cards).
  Timed formats in both modes rank by score in half-points (a clean find is 1 point, one
  hint 0.5, two or more hints 0) descending, then fewer misses, fewer hints and faster
  time. Count formats rank by finish time ascending, then fewer misses, fewer hints and
  higher score; finish time is shown to hundredths of a second (`M:SS.cc`) on the
  leaderboard and count-round game-over stats so sub-second races stay distinguishable:
  Find-the-third puzzle races use adjusted time (every finisher solves all
  puzzles; wrong answers add 5 seconds, hints add 3 seconds), while Full game card-limited
  boards use raw finish time, so ending the deck early with stranded cards is allowed and
  can win. A finished solo round enters its format's top 10 when a timed score is above
  zero or a count round has a positive finish time; the game-over panel then asks for a
  name. The last name you used (or “Your name”) appears as a muted placeholder in the
  normal text field: type to replace it, or tap **Save** to keep the suggested name.
  Saved whole-point timed boards from older versions are doubled
  to half-points on load, while old puzzle-count boards were cleared when their penalty
  rules changed; older boards without a mode load as Find-the-third boards. The
  leaderboard screen has mode tabs (Find the third / Full game) and format chips, and is
  reachable from home, either options screen and solo game-over panels; it opens on the
  round's mode and format.
  Leaderboards, last score name and round-length preferences are persisted locally: on
  Android through the C host in the app's private internal storage (`profile.json`, no
  extra Java), on Linux in `$XDG_CACHE_HOME/set-practice/profile.json` (usually
  `~/.cache/set-practice/profile.json`).
- **Multiplayer (2–6 players, shared table).** Choosing Multiplayer opens a setup screen
  first: edit each player's name in a real text field (with IME/caret/undo support).
  Untouched fields show a muted “Player 1”, “Player 2”… placeholder that vanishes as soon
  as you type, and an untouched player keeps that default name when the round starts.
  Add players (up to 6) or remove them (minimum 2). Add player sits directly below the
  player list, while Start game stays pinned at the bottom of the screen. Start game opens
  the full 81-card board; a compact strip under the stats shows each player's colour dot,
  name and score (in points, including halves). There are no fixed turns: whoever spots a
  set taps the three cards. When the set is found, the **entire screen becomes the
  attribution hitbox**: it is tiled into huge
  player zones (full-width bands for 2–3 players, 2×2 for four, 2×3 for five–six), each
  showing the player’s colour, name and score, and **tapping anywhere inside a zone**
  awards the point — quick to hit with the phone lying flat on the table. Only then does
  the result flash / extra cards show. On the final set, the game-over panel waits for
  that attribution too.
  **Wrong triples are penalized the same way:** first the board plays a ~0.9 s mistake
  animation — the three cards snap red, shrink and tilt in alternating directions with a
  POP spring while the status says “Wrong set!” — and only then do the full-screen zones
  ask “WHO PICKED IT?”. Tapping your zone subtracts one point from your score (signed,
  so it can go negative), clears the wrong selection, flashes “Wrong set. −1 for
  <name>” and ticks the total MISSES counter. New Game and Play Again reset all player
  scores but keep the roster; hints, misses and the clock are table-wide. Hinted finds are
  devalued in multiplayer too (0.5 point after one hint, 0 after two or more).
  The multiplayer end screen is a **final standings** sheet: the winner (or co-winners,
  with shared competition placement for tied scores) is called out above a ranked list
  showing each player's placement, colour dot, points, sets found and misses, with a
  compact match summary underneath. Tapping any row opens that player's breakdown: their
  placement and score plus every set they found as a miniature three-card strip, tagged
  with the points earned and whether it was hinted. The breakdown scrolls for long
  histories, and Back returns to the standings without losing Play Again. Every
  round-complete panel has a visible **Home** action, so you can leave the finished round
  without relying on system Back. Actions use two rows: solo panels put **Play Again** on
  the first row and **Home** (with the left arrow) on the left plus **Leaderboard** on the
  right of the second row; multiplayer standings and player detail put Play Again on the
  first row and a full-width **Home** row underneath. In landscape the right-hand action
  column stacks Play Again, Home and Leaderboard vertically so none of the labels wrap.
- **Mobile text entry for names.** On Android, tapping a player-name field or the
  solo leaderboard name field (in Find the third and Full game) focuses the Blood field
  and opens the system keyboard through a small Java IME bridge (`ImeBridge.java`, a
  hidden real `EditText`/`InputConnection` attached to the activity decor). The bridge
  starts each focus session seeded with the field's displayed value (empty for a
  placeholder, so typing never appends to ghost text) and then owns the text while the
  field stays focused, streaming the full UTF-8 text plus the UTF-16 selection
  (anchor/caret) as event 202; Blood applies the text and selection, and pushes caret
  changes from Blood taps/selection gestures back so typing in the middle, selection and
  keyboard cursor gestures (such as holding the space bar and sliding) stay in sync.
  Text-editing key events are routed to that hidden editor too, so IME-sent delete keys
  cannot desync the Java editor from Blood and resurrect deleted text. Blood still draws
  the field and enforces the name limit (12 characters); the name field has proper
  vertical padding so the blood-drawn caret is text-height instead of field-height. The
  activity uses `adjustResize`. This exists because the vendored `NativeActivity` host
  has no `InputConnection` of its own.
- **Back navigation follows where you came from.** Options, setup and leaderboard pushes
  are kept on a small navigation stack in `State`: opening the leaderboard from the
  Find-the-third options screen and pressing Back returns to those options; opening it
  from a finished game returns to the game-over panel; only then does Back return home.
  The header back buttons and system Back / Escape use the same stack. In a game, the
  back/menu button still opens the “Leave this game?” confirmation (Stay / Leave); a
  finished game leaves directly. On the home menu, unhandled system Back exits the app.
- **Compact top bar and progress bar.** In-game there is no persistent title header: one
  slim row has the menu button and four stats separated by thin dividers instead of
  individual chips/cards, with a thin full-width progress bar directly below it (timed
  rounds fill it with time used; card/puzzle rounds fill it with cards or puzzles
  completed). Fixed-count Find the third shows `SOLVED` as its first stat; point-scored
  modes show `SCORE`.
- **Rolling clock.** The time stat is a fixed-width `MM:SS` display whose changed digits
  roll vertically on a clipped wheel (old digit slides up and out, new digit slides up
  from below with a soft edge fade) and settles with an ease-out curve; reduced-motion
  snaps the values. Timed rounds count down (`LEFT`) from the chosen limit, while
  count-limited rounds show elapsed time (`TIME`).
- **Solo mistake penalties and attention pop.** In Find the third and solo Full game,
  a wrong answer is no longer only a miss:
  - **Timed rounds lose 5 seconds** from the countdown (rounded clock digits, progress
    bar and `LEFT` clock color react; the penalty can end the round if under 5 s remained).
  - **Fixed-count Find the third adds 5 seconds** to the elapsed `TIME` race (rolling clock
    and penalty badge react), ticks the misses counter, and leaves solved progress
    untouched; the same puzzle stays until answered correctly. There is no score to bump
    down.
  - **Count-limited Full game loses 1 point** from the score (or shows `MISS` when it is
    already zero; with only 0.5 point on the board the badge shows `−0.5`), and ticks the
    misses counter as before.
  - A dark red badge pops in near the top with a spring overshoot (`motion.POP`), floats
    up slightly and fades out over 0.9 s while the affected stat turns salmon. It is an
    overlay in the root stack, so cards and buttons do not move at all. Multiplayer keeps
    its existing `-1` attribution flow.
- **In-game feedback.** Score or solved count, misses, hints used and elapsed/remaining
  time; a wrong triple turns red and clears after 800 ms; a found set flashes a banner
  (and tells you when three extra cards were dealt).
- **Higher-contrast, cleaner Android-style UI.** Secondary text is brighter, icons use
  brighter tints (including a gold Lucide trophy for leaderboards), and full-screen
  overlays (game over, confirmations, attribution zones) sit on darker backdrops so the
  modal layer wins over the dimmed screen below. Mode lists, leaderboard entries and
  setup/options sections use flat rows and thin separators instead of wrapping every
  section in a bordered card; the game-over stats use a separator row too. Duplicate copy
  (home subtitle, repeated score prompts, setup/length summaries and “how it works”
  cards) was removed, and em dashes were replaced with normal punctuation in UI text.
  Button hover borders now brighten with their fills instead of leaving a mismatched
  outline.
- **Direction-aware screen transitions.** Blood’s `pkg/ui` provides declarative
  screen/element motion (`fade_enter`, `enter_dy`, spring `transition`, `motion` tokens)
  rather than a navigation framework, and 0.0.28 has no exit translation. Opening a
  screen slides it up from below, while Back and leaving a game slide the destination down
  from above (`State.nav_reverse`), using a quick `motion.SWIFT` curve. The old screen is
  removed immediately instead of leaving `fade_exit` ghosts, so the two pages never
  overlap; the game-over panel follows the same direction on Back. The navigation stack
  itself is ours, not Blood’s.
- **Hints nudge instead of solving, and cost something.** In **Full game** hints are
  progressive: the first press outlines just one card of a set (status: “one blue card is
  part of a set”), the second press adds the second card, and the third press reveals the
  set — the hint level stays with that board until a set is found, and repeating the full
  hint refreshes the highlight for free. In **Find the third** a hint rules out one wrong
  option at a time (faded card with an ×; tapping it does nothing), leaving the player to
  finish the deduction. In point-scored modes (Full game, Multiplayer and timed Find the
  third) a hinted find is devalued: 0.5 point after one hint, no point after two or more.
  In solo timed rounds each advancing hint also removes 3 seconds from the countdown with
  the penalty popup; in fixed-count Find the third each hint adds 3 seconds to the
  elapsed race time instead (and no score is tracked). Multiplayer hints never take time,
  and count-limited Full game hints only devalue the next set.
- **New Game asks first.** The New Game button opens a confirmation panel ("Start a new
  game?" with Cancel / New Game) so an accidental tap does not wipe the round; Play Again on
  the game-over panel still starts immediately.
- **Manual update check.** The home menu has a **Check for updates** button with a
  refresh icon. It starts an immediate background check (not just the automatic startup
  check) and reports through the update banner: “Checking for updates…”, then either the
  normal **Update … ready → Install** banner for a newer release, **“You're up to date”**
  or **“Update check failed”** (dismissable ×). The update banner lives in a root overlay
  layer, so showing, updating or dismissing it never shifts the board, footer or other
  content underneath. Linux writes a request for its long-lived
  updater worker and polls the status file; Android calls the Java `manualCheck` shim and
  receives the result as event 201.
- **Consistent icons.** Menu/back, mode cards, Leaderboard, multiplayer controls, Hint,
  New Game, Install, dismiss, refresh and Play Again use a vendored subset of
  [Lucide](https://lucide.dev) (ISC License): clean 24×24 line icons rasterised at build
  time into tinted textures — including the trophy icon, with no ad-hoc chevrons or ×
  text glyphs.
- **Animations from Blood's `pkg/motion`.** Cards fade/slide in when dealt and pop to
  1.04× when selected or 0.96× on a mistake; replacement cards keyed by card code pop in;
  the status line and game-over panel fade/slide in; buttons and the update banner use
  spring transitions (reduced-motion settings snap geometry as usual).
- **No dead ends.** A game-over panel shows why the round ended, the final stats, Play
  Again, and for solo modes the top-10 name prompt and a Leaderboard button.
- **Landscape and wide layouts.** The Android activity is no longer portrait-locked, and
  every screen switches layout when the viewport is wider than tall: Home places the
  brand, actions and version in a left column with the mode list on the right; Options
  keeps its buttons wide; Setup splits players (left) from round length and Start (right);
  Leaderboard splits format tabs (left) from a scrollable list (right); the game keeps a
  compact one-row footer with status beside Hint and New Game; Find the third puts the
  given pair beside the options; and game-over/multiplayer panels use side-by-side
  content with stacked actions. The same responsive code handles resized Linux windows.
- **Safe areas on notched phones.** The Android host reports the status bar, display
  cutout and navigation bar insets (top, bottom, and left/right side cutouts in
  landscape) to the app, which pads content and overlays so titles stay clear of camera
  notches and buttons stay above gesture bars.
- **Survives rotation and process death.** The game is serialised to JSON for Android's
  instance-state snapshot and restored on open; rotation reflows the current screen
  without losing the round, and the local profile (leaderboard, score name, round-length
  prefs) is stored separately and survives app restarts.
- **Auto-updater.** A small hint appears at the top when a newer GitHub release exists;
  the update downloads in the background and its **Install** button installs it:
  - **Linux:** the new `set-practice-linux-x86_64` is written over the running executable
    (atomic rename, mode 0755) and the app restarts itself.
  - **Android:** the signed `set-practice.apk` is downloaded into the app cache and handed
    to `PackageInstaller`; first use asks for Android's "install unknown apps" permission
    and then shows the system install dialog.
  - The website is a VitePress download and docs site with screenshots, release links and
    `version.json`; there is still no browser game.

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
Java code is the small host shims (`UpdateBridge`/`UpdateReceiver` for `HttpURLConnection`,
`org.json` and `PackageInstaller`, and `ImeBridge` for the soft keyboard) compiled into
`classes.dex`.

**Linux x86_64.** `set-practice-linux-x86_64` is a single self-contained executable
(wgpu-native and the Blood runtime are linked in; it needs a Vulkan driver and the usual
desktop libraries: Wayland/X11, xkbcommon, FreeType, HarfBuzz, Fontconfig):

```sh
chmod +x set-practice-linux-x86_64
./set-practice-linux-x86_64                     # window (X11 or Wayland)
./set-practice-linux-x86_64 --headless-render out.png --frames 2
```

The Linux updater and local profile write to `$XDG_CACHE_HOME/set-practice` (usually
`~/.cache/set-practice`): `update-status`/`update-request` for the updater and
`profile.json` for the leaderboard and preferences. Installing over a system-wide binary
needs write permission; otherwise the banner reports that the update failed.
`SET_PRACTICE_UPDATE_API` can point the checker at a mirror or local test server; release
asset and legacy state names (`set-practice.apk`, `set-practice-linux-x86_64`,
`set-practice` cache dir) are kept stable so existing installs keep updating.

## Website and `version.json`

The website at [paperbenni-bot.github.io/blood-set](https://paperbenni-bot.github.io/blood-set/)
is a plain static page deployed by the `site` CI job. It offers direct download links for
the latest signed Android APK and Linux x86_64 binary, plus a machine-readable
[`version.json`](https://paperbenni-bot.github.io/blood-set/version.json):

```json
{
  "version": "0.16.0",
  "versionCode": 22,
  "tag": "v0.16.0",
  "release_url": "https://github.com/paperbenni-bot/blood-set/releases/tag/v0.16.0",
  "releases_url": "https://github.com/paperbenni-bot/blood-set/releases",
  "assets": {
    "android_apk": "https://github.com/paperbenni-bot/blood-set/releases/latest/download/set-practice.apk",
    "linux_x86_64": "https://github.com/paperbenni-bot/blood-set/releases/latest/download/set-practice-linux-x86_64"
  }
}
```

`version.json` is generated from `app/AndroidManifest.xml` by `scripts/build-site.sh`, so
it moves with each version bump and is handy for scripts, badges or simple update checks.
The built-in app updaters still query the GitHub Releases API directly, because that is
where the release assets and redirects live.

There is **no browser build**: Blood 0.0.28 has no native browser frontend, and the project
does not ship a JavaScript/DOM rewrite, so the old headless wasm package was removed. The
game targets Android and Linux.

## How it is built

```
core/                    set_core — pure Blood, no FFI, host-testable
  game.blood             card encoding, set rule, deck, pick/hint/deal logic
  game_tests.blood       13 unit tests (rules, deck, random play-out, restarts, find-third)
  leaderboard.blood      per-mode/format top-10 ScoreBoard/Leaderboard ranking and insertion
  state.blood            State, Msg, constructors, limits, timing/progress and navigation helpers
  update.blood           on(State, Msg, Cmds): picks, hints, timers, penalties, confirmations
  profile.blood          persisted Profile JSON encode/apply
  demo.blood             named --demo states for previews and screenshots
  snapshot.blood         Android instance-state snapshot/restore
  theme.blood            colours, fonts and text styles
  layout.blood           grid fitting, clock digits/progress, status text/token, banner visibility
  view.blood             game screen: top bar, progress bar, cards, boards, footer, draw root
  screens.blood          home, options, multiplayer setup, leaderboard and shared pickers
  overlays.blood         update banner, dialogs, game over, attribution zones, penalty popup
  symbols.blood          SVG symbol definitions + decode baked masks into 27 GPU textures
  symbol_masks.blood     generated by tools/masks: 9 base64 alpha masks (no runtime SVG)
  icons.blood            Lucide icon slots, tints and mask -> texture upload
  icon_masks.blood       generated by tools/icons: 14 base64 alpha masks (64×64)
  updater.blood          pure release-tag parsing and version comparison
  ui_tests.blood         22 core gameplay/rendering/clock/updater UI tests
  mode_tests.blood       15 home/options/leaderboard/navigation/penalty/hint/transition tests
  multiplayer_tests.blood 5 local multiplayer tests
  ui_test_support.blood  shared scene/tap/wrong-triple helpers for the UI test files
  updater_tests.blood    3 updater/version tests
tools/masks/             build-time generator: set symbols -> pkg/svg -> base64 masks
tools/icons/             build-time generator: Lucide icons -> pkg/svg -> base64 masks
third_party/lucide/      Lucide ISC License text
site/                    VitePress website deployed to GitHub Pages
  index.md               landing page (custom HomeLayout with hero, modes, gallery, downloads)
  how-to-play.md         rules, modes, hints, penalties, leaderboards and platform notes
  .vitepress/            VitePress config and custom theme (components, CSS, screenshot data)
  scripts/sync-assets.mjs  copies the README screenshots into public/screenshots before build
  package.json/lock      VitePress 1.6.4 pinned with npm lockfile
app/                     set_android — the Android NativeActivity package
  main.blood             AndroidApp.h exports, updater hooks, IME text/selection sync, profile load/save
  package.blood          ffi link: Blood ui deps + the C23 host sources
  AndroidManifest.xml, res/   manifest (permissions, receiver) and adaptive icon
  android/               AndroidApp.h + host/ from Blood 0.0.28 (MIT), locally patched
                         (safe-area insets, updater, IME and profile-store helpers); see HOST_PATCH.md
  android/java/          small Java host shims: updater (GitHub + PackageInstaller) and IME bridge
  ui_host_abi.h etc.     Blood ui host headers (MIT)
linux/                   set_linux — native desktop window + background auto-updater
  main.blood             window loop, 500 ms tick, background updater worker, install/restart, profile load/save
  updater.blood          GitHub release check, manual-check requests, download, replace, respawn
scripts/build-apk.sh     Blood cdylib + javac/d8 -> aapt2 -> zipalign -> apksigner
scripts/build-site.sh    manifest version + VitePress build -> dist/site/{...,version.json}
scripts/gen-symbol-masks.sh   regenerate core/symbol_masks.blood (needs pkg/svg)
scripts/gen-icon-masks.sh     regenerate core/icon_masks.blood (needs pkg/svg)
scripts/linux-clang      BLOOD_CC wrapper that enables the wgpu-native renderer
screenshots/             offscreen renders of the game states (see above)
.github/workflows/android.yml   CI: test, build APK + Linux + site, publish releases, deploy Pages
```

- **Blood side (`set_core`).** The whole UI is a `draw(State, ui.View<Msg>)` function and
  an `on(State, Msg, ui.Cmds<Msg>)` update function, split into small focused files:
  state/update/profile/demo/snapshot, theme/layout, view/screens/overlays and
  leaderboard. Layout uses `pkg/ui` boxes, styles, gradients, shadows and `pkg/motion`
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
  The vendored `native_activity.c` carries local patches over Blood 0.0.28: safe-area
  insets (`WindowInsets` + `DisplayCutout` over JNI, event kind 200) and the updater
  bridge (event kind 201 plus JNI calls into `UpdateBridge`, with one exported Blood JNI
  wrapper so the symbol survives the cdylib export allowlist).
- **Updaters.** Shared banner state, messages (`DismissUpdate`, `InstallUpdate`) and UI
  live in `set_core`. Linux runs the checker/downloader in a background task
  (`pkg/http` + the explicit `tls.Unaudited` layer over a `fork` inside a `scope`),
  polls a small status file on ticks and performs install/restart from Blood. Android lets
  the Java shim do the network and PackageInstaller work and reports stages back through
  event 201; the game remains entirely in Blood.

### Java host shims (pilot exception) and upstream issues

The game, UI, state, tests and persistence schema are Blood. Three small hand-written
Java files remain as Android host glue for this Blood 0.0.28 pilot. They are allowed for
now, but each is mapped to the upstream Blood issues that need to be resolved before the
file can be deleted or replaced with Blood code:

| Java shim | Why it exists | Upstream issues to resolve |
|---|---|---|
| `ImeBridge.java` | `NativeActivity` has no `InputConnection`; a hidden 1×1 `EditText` streams text and selection to the focused Blood field. | **#10579** (NativeActivity fields lack text editing/paste/selection/InputConnection); related **#8428** (surrounding-text IME) and **#10704** (hardware keyboard layouts). The clean replacement is Blood’s own `BloodView` + `ui.android.Editor` path, which needs **#12097** (end-to-end example), **#5894** (link the Android host from the package) and benefits from **#5893** (Android `Ffi` testing). |
| `UpdateBridge.java`, `UpdateReceiver.java` | GitHub release check/download plus `PackageInstaller` session and a manifest `BroadcastReceiver` for the Android updater, and `Intent.ACTION_VIEW` for the website link. | **#5895** (generated thin Android component classes with native entry points, so the receiver/updater glue is Blood-backed), **#12319** (first-party OS service bindings; `PackageInstaller` is not listed there yet), and **#5756** (precompiled bridge DEX + native APK signing to drop the JDK/`d8` build dependency). Blood’s `pkg/http` could cover the network/download part, but `PackageInstaller` still needs a platform bridge. |

Notes:

- Even after those issues, some Java **inside Blood’s Android host** will remain:
  Android identifies Activities/Views/Receivers by Java class names and `InputConnection`
  is a Java framework interface. Blood’s own `BloodView.java`, `BloodEditor.java` and
  `BloodAccessibility.java` live in `pkg/ui/android/java`. The goal is generated or
  precompiled bridge classes shipped by Blood, not hand-written app Java.
- The cursor-height workaround is pure Blood (`core/view.blood` field padding); the real
  field bug is **#8641** (`field: committed caret is a full-height 1.5pt slab`).
- Non-Java host code: the profile store (`profile.json` via `blood_android_store_load/save`
  in `native_activity.c`) could move into Blood using `std.sys.Fs` once Blood exposes an
  Android app-private data/cache directory (noted on **#12319**); the vendored host copy is
  tracked by **#5894**.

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

`--demo` accepts `home`, `options`, `options_third`, `leaderboard`, `setup`, `multi`,
`multi_over`, `multi_detail`, `who`, `who_wrong`, `wrong`, `fresh` (default), `third`,
`third_hint`, `third_over`, `picked`, `invalid`, `hint`, `over`, `confirm`, `update`,
`checking` and `uptodate`. A normal interactive launch opens the home menu; headless renders skip the
updater and are deterministic. Install only the static archive
(no `libwgpu_native.so` in `/usr/local/lib`): the `ui` package links `-lwgpu_native`, so a
shared library beside the archive would be preferred and the binary would then need it at
run time.

## Website build

The site is generated with [VitePress](https://vitepress.dev) 1.6 from `site/`. It needs
Node.js 22+ and npm:

```sh
npm ci --prefix site
./scripts/build-site.sh              # production build at base /blood-set/ plus version.json
SITE_BASE=/ ./scripts/build-site.sh  # root-relative build for the local server below
python3 -m http.server --directory dist/site 8000
```

`scripts/build-site.sh` reads `versionName`/`versionCode` from `app/AndroidManifest.xml`,
exports them to VitePress, runs `npm --prefix site run build` (whose `prebuild` step copies
the README screenshots into `site/public/screenshots/`), copies `.vitepress/dist/` to
`dist/site/`, and writes `version.json`. The production site uses the `/blood-set/` base
for GitHub Pages; set `SITE_BASE=/` for a root-relative local build. For live editing run
`npm --prefix site run dev`.

The site has a custom landing page (hero with live app screenshots, mode cards, a filterable
screenshot gallery with lightbox covering all README screenshots, details, Android/Linux
download cards) and a VitePress `How to play` page. The game itself remains Android/Linux
only; `--headless-render` screenshots and native Linux previews are covered above and there
is no WebAssembly build target in the workspace anymore.

## CI and releases

`.github/workflows/android.yml` runs on every push and pull request:

- **`android` job:** installs JDK 17, Android SDK `platforms;android-34` +
  `build-tools;35.0.0`, NDK r27c and the pinned Blood 0.0.28 release archive (checksum
  verified); runs `blood pkg fetch`, `blood check`, `blood lint` and `blood test`
  (71 tests); builds `libset.so` + the Java host shims and packages the APK with
  `scripts/build-apk.sh`; uploads the `set-practice-apk` artifact.
- **`linux` job:** installs Clang 19, HarfBuzz and the other `ui` development packages,
  the wgpu-native v29 static archive, lavapipe and Blood 0.0.28; builds the single-file
  `set-practice-linux-x86_64`; checks it has no `libwgpu_native.so` dependency and
  smoke-tests it with an offscreen render; uploads the `set-practice-linux` artifact.
- **`site` job:** installs Node 22 and runs `npm ci --prefix site`, builds the VitePress
  site with `scripts/build-site.sh`, checks `version.json` parses, `index.html`,
  `how-to-play.html`, `logo.svg` and a screenshot exist, and on `main` uploads `dist/site`
  as the GitHub Pages artifact.
- **`deploy-pages` job:** on pushes to `main`, deploys that site to GitHub Pages
  (`https://paperbenni-bot.github.io/blood-set/`; Pages uses the workflow build type).
- **`publish` job:** on pushes to `main` or `v*` tags it attaches both native artifacts to
  a release.

Publishing:

- **Push to `main`** updates the `continuous` prerelease with a fresh
  `set-practice.apk` and `set-practice-linux-x86_64`.
- **Push a `v*` tag** (for example `v0.16.0`) creates a GitHub Release with both files
  attached and generated notes.

Signing: the APK step uses Android keystore secrets `ANDROID_KEYSTORE_BASE64` (base64 of
a JKS/PKCS12 keystore with alias `release`) and `ANDROID_KEYSTORE_PASSWORD` when they are
set, so release updates share one signing key (required for the Android updater to be able
to install an update over the current app). Without them it falls back to a throwaway debug
key generated per build.

## Build from source

Android prerequisites:

- Blood **0.0.28** on `PATH` (`blood --version`); the release archive includes `std-store`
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
`blood build setapp.main --release --emit cdylib --target android-arm64`, compiles the
Java host shims (`UpdateBridge`/`UpdateReceiver`, `ImeBridge`) with `javac`
and `d8` into `classes.dex`, then packages and signs the APK with `aapt2`, `zipalign -P 16`
and `apksigner`. It points `BLOOD_CC` at the NDK's
`aarch64-linux-android28-clang` so the C23 host is compiled with the NDK sysroot. Set
`SIGNING_KEYSTORE` and `SIGNING_PASSWORD` to sign with your own key.

## Tests

```sh
blood test     # 71 tests, all on the host, no Android tools or GPU needed
blood check
blood lint     # 0 findings
```

`core/game_tests.blood` checks the rules exhaustively (each pair of cards has one
completion; greedy play uses the whole deck and terminates) and simulates 300 random
moves. The UI tests (`core/ui_tests.blood`, `core/mode_tests.blood`,
`core/multiplayer_tests.blood`, with shared helpers in `ui_test_support.blood`) drive the
real `ui.Scene` with `ui.FakeShell` and `ui.OutlineText`: they lay out a phone-sized
frame, tap cards and buttons by their
presented coordinates, advances timers, plays a game to the end, restarts from the
game-over panel, checks the grid fit and safe-area padding (including 860×411 landscape
layouts for game, home, options, setup, leaderboard, Find the third, game-over and
multiplayer screens with top/bottom/left/right insets), checks the generated symbol
SVGs, checks the update banner/install/dismiss flow, verifies that the update overlay
does not move the board or footer, and that selecting a card animates
(`wants_frame_now()`), exercises the home menu, all modes, the find-the-third mistake/
progressive-hint/correct flow, the round-length option screens and card/time limits, the
Find-the-third top-10 prompt and saved time/score, solo Full game timed/card-limited
leaderboard saving and mode tabs, per-mode and per-format leaderboard isolation,
score-first timed vs time-first count ordering and schema migration (old count boards
cleared, legacy boards default to Find the third), countdown clock and progress helpers,
home version link and bottom-anchored
menu, the navigation stack back paths and directional slide/no-overlap transition, solo
time/point penalties and penalty overlay, fixed-count Find-the-third time-race penalties
and adjusted-time ranking, the full-game 1→2→3 card hint stages, hint devaluation/time
costs in every mode, the New Game and Leave confirmation cancel/confirm paths (including Escape/Back), the multiplayer setup
(add/remove/edit player fields, start), who-found/wrong-triple attribution (full-screen
zone grid, corner taps, the mistake animation delay before zones open, six-player setup
layout, negative scores, hint devaluation in attribution, a full game to the end with
per-player totals and Play Again resetting scores, ranked standings with shared tie
placement, found-set history strips, the player breakdown drill-in and empty state,
six-player results/detail fit, snapshot history round-trips, visible Home actions on every
round-complete screen, muted placeholder fields that start empty and replace cleanly on
typing, saving a score with its suggested ghost name, IME name bytes), the manual
update-check checking/up-to-date/failed states and poll timer, and verifies that a clock
second change paints two rolling digit faces with
edge fade and requests roll frames, and round-trips the snapshot (clearing runtime
image/icon ids/updater state).
`core/updater_tests.blood` covers release-tag parsing, version comparison and updater
report transitions. Time formatting tests cover the hundredths display (`M:SS.cc`) used
for count-board finish times.

Formal verification: the game does **not** use Blood's `verify` platform. Its tests are
executable unit/property tests run by `blood test`, with model-style checks written by
hand in `core/game_tests.blood` (exhaustive pair/completion properties and random play
simulation) plus runtime `requires`/`ensures` contracts and `@budget` annotations. Blood
0.0.28 does ship a pure `verify` package (model exploration/model checking, property
testing with shrinking, simulation, and conformance/refinement drivers) that could be
added as a test dependency later, but compiler-integrated proof verification is still
open upstream (anomalyco/blood#11405; draft PR #12504).

The Linux updater was also exercised manually end to end: a local test server advertised
a newer release, the app downloaded the fake asset in the background, the banner appeared,
clicking **Install** replaced the executable atomically, the old process quit and the new
one launched.

## Blood 0.0.28 notes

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
- `pkg/http` + the explicit `tls.Unaudited` layer (Blood's pre-alpha pure-Blood HTTP/TLS
  client) fetched the GitHub API and followed the release-asset redirect; Linux gets a
  self-contained updater with no curl dependency. Since 0.0.27 `tls.Tls` is an explicit
  capability rather than an internal detail of `http.ClientFetch`. It adds ~1.6 MB to the
  binary and the package carries an upstream pre-alpha/unaudited warning.
- `std.tasks` scopes/`fork`, `ui.Cmds.quit`, `std.os.replace_file_bytes_with_mode` and
  `std.sys.spawn_io(...).detach()` covered the whole Linux check/download/replace/restart
  flow in Blood.

**Rough edges we hit**

- **No browser host in Blood.** `ui.web` is a Blood surface adapter plus ~120 KB of
  JavaScript renderer/DOM host; there is no native Blood browser drawing/input layer.
  Without a JS/DOM frontend, browser rendering is not possible in 0.0.28, so this repo
  ships no browser game at all — only a static download site and `version.json`.
- **`pkg/http` at 0.0.28 needs redirect handling and a large body cap.** `ClientFetch` is
  single-hop, so the updater uses `execute_with_redirects`; the default 8 MiB response cap
  is smaller than the ~8.8 MB Linux binary, so the asset request raises it explicitly.
- **`/proc/self/exe` after an update.** Once the running executable is atomically replaced,
  `std.os.self_path()` resolves to `<path> (deleted)`, so the Linux app resolves its path
  at startup and keeps it for the post-install restart.
- **`BLOOD_CC` overrides NDK discovery.** A shell exported `BLOOD_CC=clang-19` made Blood
  compile the Android C sources with the host clang and fail with a host-header error
  instead of falling back to the NDK. The build script points `BLOOD_CC` at the NDK's
  `aarch64-linux-android28-clang` explicitly.
- **The host is copied and locally patched.** The C sources and headers for Blood's C23
  Android host must be vendored into the app (the `ui.android` README lists them), and
  there is no APK command in the toolchain; `scripts/build-apk.sh` fills that gap. The vendored
  host ignores safe-area insets upstream (issue #8440), so this repo patches
  `native_activity.c` to dispatch top/bottom insets (event kind 200) and left/right
  landscape insets (event kind 203), and adds the updater bridge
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
`ui_icons.h` and `mac/ui_types.h` headers are from
[anomalyco/blood](https://github.com/anomalyco/blood) under the MIT licence (see
`app/android/BLOOD-LICENSE`); `app/android/host/native_activity.c`
carries small local patches for safe-area insets and the auto-updater bridge (documented in
`app/android/HOST_PATCH.md`). The website source under `site/` (built with VitePress, MIT)
and the Android Java host shims (`app/android/java/`) are original code in this repo under
the same MIT licence.
The vendored icon geometry in `tools/icons/` and the generated `core/icon_masks.blood`
are from [Lucide](https://lucide.dev) under the ISC License (see `third_party/lucide/LICENSE`).
The app is built with Blood's `ui`, `ui.tokens`, `ui.android`, `motion`, `svg` (build-time
mask/icon generator), `tls` and `http` (Linux updater) packages, fetched at tag `v0.0.28`
(pinned in `package.lock`).
