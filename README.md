# دليل دبي (Dubai Guide)

Android app for a work trip to Dubai, 12–19 December 2026: daily plan, maps, food, shopping, budget and a temporary hotel search.

## Install and update

- Download the APK of the latest release from [Releases](../../releases/latest) and install it.
- After that, the app checks this repository's latest release when it opens. When a newer version exists it shows **تحديث**: the app downloads the APK and Android asks you to confirm the install. Your saved data stays.
- Manual check: More → «تحديث التطبيق».

## Build

The app is a WebView around the files in `app/web/`. It builds without Gradle, using the Android SDK (build-tools 35, platform 35), a JDK and Python.

```powershell
$env:DG_KS_PASS = '<keystore password>'
.\app\build.ps1
```

- The signing keystore is not in this repository. By default the script looks for `..\dubai-guide-keystore\release.keystore`, next to this folder; set `DG_KEYSTORE` to use another path. Every release must be signed with the same key, or phones refuse the update.
- The APK is written to `dist\DubaiGuide-v<version>.apk`.

## Release a new version

1. In `app/build.ps1`, raise `$verCode` by 1 and set the new `$verName`.
2. Build.
3. Publish a release whose tag is `v` + `$verName`, with the APK attached:

```powershell
gh release create v8.6 dist\DubaiGuide-v8.6.apk --title "8.6" --notes "What changed"
```

The app compares the release tag with its installed version, so the tag must be higher than the version on the phone.

## Credits

Photos: see `media/media.json` for each photo's author, license and source. Map: [Leaflet](https://leafletjs.com) (BSD-2). Fonts: IBM Plex Sans Arabic and Readex Pro (SIL Open Font License).
