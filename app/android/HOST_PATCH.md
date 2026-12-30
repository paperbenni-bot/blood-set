# Local patches to the vendored Android host

The C23 host under `app/android/host/` (and `app/android/AndroidApp.h`, `app/ui_host_abi*.h`)
is vendored from Blood `pkg/ui` at tag `v0.0.26` (MIT, see `BLOOD-LICENSE`). Everything
here is a delta over that upstream snapshot. Re-apply it when updating the vendored host.

## `host/native_activity.c`

1. **Safe-area insets (event kind 200).**
   - `BLOOD_ANDROID_EV_INSETS 200u`.
   - `blood_android_read_insets_px()` reads `WindowInsets` (`getSystemWindowInsetTop/Bottom`)
     and `DisplayCutout` (`getSafeInsetTop/Bottom`) over JNI.
   - `blood_android_dispatch_insets()` sends `a` = top, `b` = bottom (1/16 dp) after window
     configuration and on focus/content-rect changes.
   - Handled in `app/main.blood`: updates `State.safe_top/safe_bottom`.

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

- event kind `BLOOD_ANDROID_EV_IME_TEXT 202u` (UTF-8 text payload).
- `blood_android_ime_show(handle, text, len)`, `blood_android_ime_hide(handle)` and
  `blood_android_ime_text(env, byte_array)` wired through the `AndroidImeHost` extern
  service; `blood_android_ime_show` caches the host frame token so the Java main-thread
  callback can dispatch event 202 through `blood_android_dispatch_pinned`.
- The exported Blood JNI wrapper
  `Java_io_github_paperbennibot_set_ImeBridge_nativeText(env, cls, byte_array)` (listed in
  `app/package.blood` `ffi.symbols` so the cdylib version script exports it).

`ImeBridge.java` attaches a 1×1 transparent `EditText` to the activity decor on first
focus, seeds it with the focused field's current UTF-8 name, and calls
`InputMethodManager.showSoftInput` on it. Its `TextWatcher` sends UTF-8 bytes to the
native wrapper (seeding guarded so programmatic fills do not echo). `hide()` clears focus
and hides the IME. `app/main.blood` tracks the focused player field (`screen == SETUP`
plus the field `ui.Id`) and drives show/hide; `EV_IME_TEXT` updates `State.players` via
`setui.set_player_name`. `AndroidManifest.xml` sets `windowSoftInputMode="adjustResize"`.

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
- `AndroidManifest.xml`: `INTERNET` and `REQUEST_INSTALL_PACKAGES` permissions, the
  non-exported `UpdateReceiver`, and `classes.dex` packaged by `scripts/build-apk.sh`
  (the manifest no longer sets `android:hasCode="false"`).
- `scripts/build-apk.sh` compiles the Java with `javac -source 8 -target 8` against
  `android.jar` and dexes it with build-tools `d8 --min-api 28`.
