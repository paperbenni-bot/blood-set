# Local patches to the vendored Android host

The C23 host under `app/android/host/` (and `app/android/AndroidApp.h`, `app/ui_host_abi*.h`)
is vendored from Blood `pkg/ui` at tag `v0.0.28` (MIT, see `BLOOD-LICENSE`). Everything
here is a delta over that upstream snapshot. Re-apply it when updating the vendored host.

The `v0.0.28` refresh updated upstream `native_activity.c` (text field offsets and
announcement exports), `image_store.h` (`UI_MAX_IMAGES`), `text_android.h`, `ui_clips.h`,
`ui_host_abi.h`, and `ui_host_abi_gen.h`; the local patches below were re-applied on top.
This app builds the NativeActivity host without `BLOOD_ANDROID_VIEW`, so the BloodView-only
`view_jni.inc`, `a11y_announce.h`, and `ui_ime.h` are not vendored, and
`blood_ui_a11y_announce` returns 0. Only files needed by the NativeActivity build are
checked in.

## `host/native_activity.c`

1. **Safe-area insets (event kinds 200 and 203).**
   - `BLOOD_ANDROID_EV_INSETS 200u` and `BLOOD_ANDROID_EV_INSETS_SIDE 203u`.
   - `blood_android_read_insets_px()` reads `WindowInsets`
     (`getSystemWindowInsetTop/Bottom/Left/Right`) and `DisplayCutout`
     (`getSafeInsetTop/Bottom/Left/Right`) over JNI, so landscape cutouts and side
     navigation bars are included.
   - `blood_android_dispatch_insets()` sends top/bottom as event 200 and left/right as
     event 203 (`a`/`b`, 1/16 dp) after window configuration and on focus/content-rect
     changes.
   - Handled in `app/main.blood`: updates
     `State.safe_top/safe_bottom/safe_left/safe_right`; the layouts pad content and
     overlays by these insets.

2. **Auto-updater bridge (event kind 201).**
   - `BLOOD_ANDROID_EV_UPDATE 201u`; `a` = stage (1 downloading, 2 ready, 3 failed) and the
     text payload is the release tag.
   - Exported C functions for the Blood extern service `AndroidUpdateHost`:
     `blood_android_update_check(handle)`, `blood_android_update_manual_check(handle)`,
     `blood_android_update_install(handle)` and `blood_android_update_status(env, tag, stage)`.
   - `blood_android_update_check` caches the active host's frame token; the Java main-thread
     callback arrives via the exported Blood JNI wrapper
     `Java_io_github_paperbennibot_set_UpdateBridge_nativeStatus` (declared in
     `app/main.blood` and listed in `app/package.blood` `ffi.symbols` so Blood's cdylib
     version script keeps it visible) -> `blood_android_update_status` -> event 201 through
     `blood_android_dispatch_pinned`.
   - `blood_android_app_class()` loads `io.github.paperbennibot.set.UpdateBridge` through the
     activity's ClassLoader (the APK class loader, not the boot loader `FindClass` sees from
     native code).

## IME bridge (Java `ImeBridge` <-> Blood event 202)

`NativeActivity` has no `InputConnection`, and the vendored host only toggles
`InputMethodManager` visibility. `native_activity.c` therefore adds:

- event kind `BLOOD_ANDROID_EV_IME_TEXT 202u`: full UTF-8 text payload plus the hidden
  editor's UTF-16 selection in `a` (anchor) and `b` (caret).
- `blood_android_ime_show(handle, text, len)`, `blood_android_ime_resume(handle)`,
  `blood_android_ime_hide(handle)`, `blood_android_ime_select(handle, start, end)`
  (Blood caret -> hidden editor) and `blood_android_ime_edit(env, byte_array, start, end)`
  (Java -> Blood event 202) wired through the `AndroidImeHost` extern service. `show`
  caches the host frame token so the Java main-thread callback can dispatch event 202
  through `blood_android_dispatch_pinned`. While the bridge is active the host leaves
  text-editing keys (characters, space, Backspace, forward delete) unhandled so
  `ViewRootImpl` dispatches them to the focused hidden `EditText` instead of also editing
  Blood's mirrored field; otherwise IME-sent delete keys or hardware keys would desync the
  two copies and typing could resurrect previously deleted text.
- The exported Blood JNI wrapper
  `Java_io_github_paperbennibot_set_ImeBridge_nativeEdit(env, cls, byte_array, start, end)`
  (listed in `app/package.blood` `ffi.symbols` so the cdylib version script exports it).

`ImeBridge.java` attaches a 1×1 transparent `BridgeEditText` (an `EditText` subclass) to
the activity decor on first focus. `show()` starts a new editing session: it seeds the
field's displayed UTF-8 value (empty when Blood is showing a placeholder hint, so
placeholders never become real prefill) and end selection, requests focus, restarts input
and opens the keyboard. Its `TextWatcher` and `onSelectionChanged` send the full text plus UTF-16
selection through `nativeEdit` when the snapshot actually changed (seeding/syncing
guarded so programmatic updates do not echo); callbacks raised while native is inside
`show`/`resume`/`select`/`hide` are posted to the next main-loop turn instead of calling
back re-entrantly (where the host would drop them). This carries typing, composition,
space-bar cursor slides and selection changes back to Blood. `resume()` only reopens the
keyboard for the still-focused field after Back hid it, without reseeding text,
changing selection or calling `restartInput`; `select()` moves the hidden editor's
selection without echoing; `hide()` clears focus and hides the IME.

`app/main.blood` tracks the focused field: player-name fields in setup and the solo
leaderboard name field on the game-over panel in both Find the third and Full game. When
a field gains focus, Blood seeds the hidden editor once with its displayed value (empty
for placeholder-only text) and from then on treats it as the text owner while focused; a
later tap only calls `resume()`, never re-seeding from Blood's copy or restarting the IME. `EV_IME_TEXT` updates the name
(`setui.set_player_name` / `setui.set_score_name`) and queues the incoming selection;
on the next frame Blood applies it with `ui.ios.EV_SELECT` (UTF-16 offsets against the
newly laid out field) and records the editor's sorted selection bounds so its shown
`ime_cursor` does not push a redundant `AndroidImeHost.select` back into a composing
IME. When Blood's own tap/gesture changes the caret, the shown selection differs and is
pushed with `select` as before. The player-name and score-name field styles use explicit
vertical padding so Blood's drawn caret is text-height instead of the full 42 pt field
height. `AndroidManifest.xml` sets `windowSoftInputMode="adjustResize"`.

## Local profile store (internal storage <-> Blood)

- `blood_android_store_load(handle, out, cap)` reads `<activity->internalDataPath>/profile.json`
  into Blood's buffer and returns the byte length (or 0 when missing/unreadable).
- `blood_android_store_save(handle, data, len)` writes the JSON to `profile.json.tmp` in the
  same directory and atomically renames it over `profile.json`.
- Both are wired through the `AndroidStoreHost` extern service in `app/main.blood`. On the
  first event the app loads the profile once and merges it with `setui.apply_profile`;
  whenever `State.profile_dirty` is set (leaderboard save or round-length change), it calls
  `setui.profile_json` and saves. The JSON schema lives in Blood (`Profile` in
  `core/state.blood`); no Java is involved, the C host just stores the bytes in the app's
  private data directory.

## Java shim removal path (pilot exception)

Hand-written Java is allowed for now, but every shim is paired with the upstream Blood
issues that would let us drop or replace it:

- `ImeBridge.java` → **anomalyco/blood#10579** (NativeActivity fields have no
  `InputConnection`/text editing), plus **#8428** (surrounding-text IME) and **#10704**
  (non-US hardware keyboards). Alternatively move the app to Blood’s `BloodView` +
  `ui.android.Editor`: **#12097**, **#5894**, **#5893**. The caret-size workaround is pure
  Blood padding; upstream bug **#8641**.
- `UpdateBridge.java` / `UpdateReceiver.java` → **#5895** (generated thin Android component
  classes backed by native exports), **#12319** (first-party OS services, including
  `PackageInstaller` in-app updates), **#5756** (precompiled bridge DEX + native APK
  signing so the build does not need a JDK). Blood’s `pkg/http` could replace the
  GitHub/download half once wired in.
- Profile store (`blood_android_store_load/save` in `native_activity.c`) is C host glue,
  not Java; it could become `std.sys.Fs` in Blood once an Android app-private data/cache
  directory helper exists (noted on **#12319**). Vendored host copying is **#5894**.

Some Java in Blood’s own Android host (`BloodView.java`, `BloodEditor.java`,
`BloodAccessibility.java`) is expected to remain because Android framework interfaces and
manifest components are Java classes; upstream should generate/precompile that bridge
(#5895/#5756) rather than every app hand-writing it.

## Java shims (`app/android/java/io/github/paperbennibot/set/`)

- `UpdateBridge.java`: background check of
  `https://api.github.com/repos/paperbenni-bot/blood-set/releases/latest`, semver comparison
  against the installed `versionName`, download of the `set-practice.apk` asset into
  `cacheDir/updates/set-practice.apk`, and `PackageInstaller` session commit. `check()`
  is the automatic startup check (silent when up to date/offline); `manualCheck()` backs
  the home-screen “Check for updates” button and reports `STAGE_UP_TO_DATE` (5) or
  `STAGE_FAILED` (3) back to Blood too. Requests
  `Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES` when `canRequestPackageInstalls()` is false.
- `UpdateReceiver.java`: receives the PackageInstaller session status; starts the system's
  pending-user-action install confirmation or reports failure to the Blood app via native
  status.
- `UpdateBridge.java` also answers `openUrl(Context, byte[])` for the home version label;
  `blood_android_open_url(handle, url, len)` (exported through `AndroidLinkHost` in
  `app/main.blood`) calls it to launch `Intent.ACTION_VIEW` in the system browser.
- `ImeBridge.java`: hidden `BridgeEditText`/`InputConnection` bridge described above.
- `AndroidManifest.xml`: `INTERNET` and `REQUEST_INSTALL_PACKAGES` permissions, the
  non-exported `UpdateReceiver`, and `classes.dex` packaged by `scripts/build-apk.sh`
  (the manifest no longer sets `android:hasCode="false"`).
- `scripts/build-apk.sh` compiles the Java with `javac -source 8 -target 8` against
  `android.jar` and dexes it with build-tools `d8 --min-api 28`.
