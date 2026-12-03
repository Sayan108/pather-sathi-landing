# Pather Sathi Driver Landing Page

A React and Vite landing page for the Pather Sathi driver app. It presents the
driver workflow and provides a direct Android APK download.
Visitors can switch between English and Bengali; their selection is saved in
the browser.

## Development

Use a Node.js version supported by the installed Vite release, then run:

```bash
npm install
npm run dev
npm run build
```

The production site is written to `dist/`.

## Driver APK

All download buttons use the URL in `src/download.js`. The file currently
included at `public/pather-sathi-driver-release.apk` is a signed release build
for Android 7.0 and later. Vite copies it into `dist/` when building. Test it
on a device and protect the app's signing key before public distribution. See
[APP_INTEGRATION.md](./APP_INTEGRATION.md).

The landing page does not itself connect to the backend or report live driver
statistics. Its content describes functionality in the driver app.

## Customization

Page sections are in `src/components/`, translations are in
`src/translations.js`, and shared styles are in `src/App.css`.
The app's driver logo is in `public/driver-logo.png`. See
[DEPLOYMENT.md](./DEPLOYMENT.md) for deployment guidance.
