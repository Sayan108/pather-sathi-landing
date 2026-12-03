# Driver App Integration

The landing page provides a direct download of the Android driver APK. It does
not implement app authentication, backend API calls, analytics, or deep links.

## Current APK

`public/pather-sathi-driver-release.apk` is a signed driver release build
(`com.pathersathi.driver`, version 1.0, version code 4, Android 7.0+).
Its signing certificate matches the app project's existing release bundle.
The download URL is defined once in `src/download.js` and uses Vite's base
URL so it works when the site is deployed under a subpath.

The existing app project's signing setup uses a default keystore password
present in its build script. Secure the signing key and credentials before
public distribution, and plan any key rotation carefully to preserve upgrade
compatibility. Do not publish signing keys or credentials.

After building the landing page, verify that the APK exists in `dist/`, that
every download button returns the intended APK, and that it installs and
connects to the intended backend on an Android device. Android may require
permission to install apps from the browser. The previously distributed debug
APK has a different signature and may need to be uninstalled before installing
this release; uninstalling can remove local app data.

The page's features and onboarding descriptions are based on the driver app
and backend, rather than live data. Recheck them when the app changes.
