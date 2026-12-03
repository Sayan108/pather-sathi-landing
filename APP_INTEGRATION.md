# Integration Guide: Landing Page & Driver App

This guide explains how to integrate this landing page with the Pather Sathi Capacitor driver app to ensure they work seamlessly together.

## Overview

The landing page serves as the marketing entry point and directs users to:
1. Download the driver app from Google Play Store
2. Download directly via APK for quick testing
3. Access support and information about the platform

The Capacitor driver app is a cross-platform mobile application built with Capacitor that works on Android (and iOS).

## Play Store Integration

### Setup Play Store Links

1. **Update Play Store URL in Landing Page**

The landing page currently uses this placeholder:
```
https://play.google.com/store/apps/details?id=com.pathersathi.driver
```

Replace with your actual package ID once your app is published:

Files to update:
- `src/components/Hero.jsx` (line ~26)
- `src/components/DownloadCTA.jsx` (line ~25)
- `src/components/Footer.jsx` (line ~43)

### Publishing to Google Play Store

1. **Build signed APK**:
```bash
npm run build
npx cap build android --release
```

2. **Sign APK**:
```bash
jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 \
  -keystore pathersathi-key.keystore \
  android/app/build/outputs/bundle/release/app-release.aab \
  pather-sathi-key
```

3. **Upload to Play Console**:
   - Go to [Google Play Console](https://play.google.com/console)
   - Create app → Pather Sathi Driver
   - Fill in store listing details
   - Upload APK/AAB
   - Wait for approval

## Direct APK Download

For testing or distribution outside Play Store:

### Setting Up APK Download

1. **Host APK on Server**:
```bash
# After building APK
npm run build
npx cap build android --release

# Upload to your server or cloud storage
aws s3 cp android/app/build/outputs/apk/release/app-release.apk \
  s3://pathersathi-downloads/driver-app-latest.apk
```

2. **Update Landing Page**:

Create a new component `src/components/APKDownloadForm.jsx`:

```jsx
import React, { useState } from 'react'

function APKDownloadForm() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Send email to backend for APK download link
    const response = await fetch('/api/request-apk', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    })

    if (response.ok) {
      setSubmitted(true)
      // Download starts automatically or link sent via email
      window.location.href = 'https://your-server.com/apk/driver-app-latest.apk'
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="email" 
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        required
      />
      <button type="submit">Download APK</button>
      {submitted && <p>Download started! Check your downloads folder.</p>}
    </form>
  )
}

export default APKDownloadForm
```

## Deep Linking Between App and Web

Deep links allow users to open the app directly from the landing page.

### Configure Deep Links

1. **In Capacitor App** (`capacitor.config.json`):
```json
{
  "appId": "com.pathersathi.driver",
  "appName": "Pather Sathi",
  "plugins": {
    "AppLinks": {
      "assetStatements": [
        {
          "relation": ["delegate_permission/common.handle_all_urls"],
          "target": {
            "namespace": "web",
            "site": "https://pathersathi.com"
          }
        }
      ]
    }
  }
}
```

2. **On Landing Page** - Create deep links:

```jsx
// In Hero.jsx or DownloadCTA.jsx
const handleAppDownload = () => {
  // Try to open app first
  window.location.href = 'pathersathi://home'
  
  // If app not installed, redirect to Play Store after 2 seconds
  setTimeout(() => {
    window.location.href = 'https://play.google.com/store/apps/details?id=com.pathersathi.driver'
  }, 2000)
}
```

### Supported Deep Links

Add these routes to your Capacitor app:

```
pathersathi://home              // App home
pathersathi://driver/signup     // Driver signup flow
pathersathi://driver/login      // Driver login
pathersathi://driver/earnings   // Earnings page
pathersathi://driver/support    // Support chat
```

## API Integration

### Shared Backend API

Both the landing page and driver app use the same backend:

```javascript
// src/api/config.js
export const API_BASE_URL = process.env.VITE_API_URL || 'https://api.pathersathi.com'

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: `${API_BASE_URL}/auth/login`,
    SIGNUP: `${API_BASE_URL}/auth/signup`,
    VERIFY_OTP: `${API_BASE_URL}/auth/verify-otp`
  },
  DRIVERS: {
    PROFILE: `${API_BASE_URL}/drivers/profile`,
    EARNINGS: `${API_BASE_URL}/drivers/earnings`,
    STATS: `${API_BASE_URL}/drivers/stats`
  }
}
```

### Tracking App Installs

Add tracking to monitor driver app downloads:

```jsx
// src/components/DownloadCTA.jsx
const handlePlayStoreClick = () => {
  // Track event
  gtag('event', 'download_driver_app', {
    platform: 'android',
    source: 'landing_page'
  })
  
  // Open Play Store
  window.location.href = 'https://play.google.com/store/apps/details?id=com.pathersathi.driver'
}
```

## Testing Compatibility

### Test Scenarios

1. **App Installation**
   - [ ] Test Play Store link on Android device
   - [ ] Test direct APK download
   - [ ] Verify app installs correctly
   - [ ] Check app starts without errors

2. **Deep Linking**
   - [ ] Click deep link from landing page
   - [ ] Verify app opens with correct screen
   - [ ] Test when app not installed (should redirect to Play Store)

3. **User Flow**
   - [ ] Sign up via landing page → opens in app
   - [ ] Download app → complete signup in app
   - [ ] Login from app → check if data syncs
   - [ ] Verify earnings/profile data consistency

4. **Device Testing**
   - [ ] Test on Android 10 and above
   - [ ] Test on tablet and phone
   - [ ] Test with different screen sizes
   - [ ] Test on slow network conditions

### Automation Testing

Create end-to-end tests with Playwright:

```javascript
// tests/app-landing-integration.spec.js
import { test, expect } from '@playwright/test'

test('Play Store link opens app store', async ({ page }) => {
  await page.goto('https://pathersathi.com')
  
  const downloadBtn = page.locator('[href*="play.google.com"]')
  await expect(downloadBtn).toBeVisible()
  
  // Verify URL is correct
  const href = await downloadBtn.getAttribute('href')
  expect(href).toContain('com.pathersathi.driver')
})

test('Deep link opens app correctly', async ({ context }) => {
  // Test deep link
  const page = await context.newPage()
  await page.goto('pathersathi://driver/signup')
  
  // Verify app opens (or redirects if not installed)
  expect(page.url()).toContain('pathersathi')
})
```

## Communication Between App and Web

### WebView Communication (if using WebView)

If the driver app uses a WebView to embed web content:

```javascript
// In Capacitor app (native code)
// Define bridge
window.patherSathiBridge = {
  postMessage: (message) => {
    // Send to native app
  }
}

// In landing page
window.patherSathiBridge?.postMessage({
  action: 'USER_LOGGED_IN',
  userId: '12345'
})
```

### App to Web Communication

```javascript
// From Capacitor app to web
Plugins.Bridge.sendMessage({
  action: 'UPDATE_DRIVER_STATUS',
  status: 'online'
})

// Listen in web
window.addEventListener('APP_MESSAGE', (event) => {
  console.log('Message from app:', event.detail)
})
```

## Troubleshooting

### Common Issues

**Issue**: App not opening from landing page link
- Solution: Verify package ID matches in Play Store
- Check deep link configuration
- Ensure app is installed on device

**Issue**: Can't download APK directly
- Solution: Check CORS headers on APK hosting server
- Verify file download permissions
- Try using `download` attribute on link

**Issue**: Data not syncing between app and web
- Solution: Ensure API endpoints match
- Check authentication tokens
- Verify API response format matches app expectations

**Issue**: App crashes after download
- Solution: Check for required permissions in AndroidManifest.xml
- Review Capacitor plugin compatibility
- Test APK on emulator for detailed error logs

## Monitoring and Analytics

### Track User Journey

```javascript
// src/analytics/tracking.js
export const trackUserJourney = {
  viewedLanding: () => gtag('event', 'page_view'),
  clickedDownload: () => gtag('event', 'click_download'),
  completedSignup: (userId) => gtag('event', 'signup', { user_id: userId }),
  installedApp: (userId) => gtag('event', 'app_installed', { user_id: userId })
}
```

### Setup Analytics Events

Add Google Analytics 4 to track:
- Landing page views
- Download button clicks
- Conversion to app install
- Driver signup completion
- Earnings tracking

## Versioning Strategy

Maintain compatibility between landing page and app versions:

```
pather-sathi-landing/
├── v1/
│   ├── compatible-with: driver-app >= 1.0.0
│   └── ...
└── v2/
    ├── compatible-with: driver-app >= 2.0.0
    └── ...
```

## Support Resources

For integration issues:
1. Check Capacitor documentation: https://capacitorjs.com
2. Review Google Play Store guidelines: https://play.google.com/console
3. Debug with Chrome DevTools: `chrome://inspect`
4. Check logcat for app errors: `adb logcat`

## Next Steps

1. [ ] Update Play Store links with real package ID
2. [ ] Set up APK hosting server
3. [ ] Configure deep linking in app
4. [ ] Test all user flows
5. [ ] Set up analytics tracking
6. [ ] Deploy to Vercel/Netlify
7. [ ] Submit app to Play Store
8. [ ] Monitor for issues post-launch
