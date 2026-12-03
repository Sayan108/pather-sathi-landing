# Quick Start Guide

Get the Pather Sathi landing page up and running in minutes!

## 1. Prerequisites

- Node.js v16+ ([Download](https://nodejs.org/))
- npm (comes with Node.js)
- Git
- Code editor (VS Code recommended)

## 2. Clone or Download the Repository

```bash
# Clone from GitHub (once you push it)
git clone https://github.com/Sayan108/pather-sathi-landing.git
cd pather-sathi-landing
```

Or download as ZIP and extract.

## 3. Install Dependencies

```bash
npm install
```

This installs React, Vite, and other required packages.

## 4. Start Development Server

```bash
npm run dev
```

The site will open automatically at `http://localhost:5173`

## 5. Make Changes

Edit files in the `src/` folder:
- Change text in components (e.g., `src/components/Hero.jsx`)
- Modify styles in CSS files (e.g., `src/components/Hero.css`)
- Update Play Store link in `DownloadCTA.jsx`

Your changes hot-reload automatically!

## 6. Build for Production

```bash
npm run build
```

This creates an optimized version in the `dist/` folder.

## 7. Deploy

### Option A: Vercel (Easiest)

```bash
npm install -g vercel
vercel
```

### Option B: Netlify

1. Build: `npm run build`
2. Go to [netlify.com](https://netlify.com)
3. Drag & drop the `dist/` folder

### Option C: GitHub Pages

```bash
npm install -g gh-pages
npm run deploy
```

## 8. Update Key Information

Before deploying, update:

### Play Store Link
1. Go to `src/components/Hero.jsx`
2. Replace line 26:
```jsx
href="https://play.google.com/store/apps/details?id=com.pathersathi.driver"
```

3. Do the same in `DownloadCTA.jsx` and `Footer.jsx`

### Company Info
1. Edit `src/components/Footer.jsx`
2. Update social media links, email, etc.

### Content Changes
- Hero heading: `src/components/Hero.jsx`
- Features: `src/components/Features.jsx`
- FAQ: `src/components/FAQ.jsx`
- How it works: `src/components/HowItWorks.jsx`

## 9. Customize Colors

Edit `src/App.css`:

```css
:root {
  --primary-color: #0066cc;      /* Main blue */
  --secondary-color: #00cc66;    /* Green */
  --accent-color: #ff6b35;       /* Orange */
  /* ... more colors ... */
}
```

## 10. File Structure

```
src/
├── components/          # Reusable page sections
│   ├── Hero.jsx        # Main banner
│   ├── Features.jsx    # Feature cards
│   ├── HowItWorks.jsx  # 4-step process
│   ├── DownloadCTA.jsx # Download buttons
│   ├── FAQ.jsx         # Questions & answers
│   └── Footer.jsx      # Footer
├── App.jsx             # Main component
├── App.css             # Global styles
├── main.jsx            # Entry point
└── index.css           # Base styles
```

## Common Tasks

### Add New Section

1. Create `src/components/NewSection.jsx`:
```jsx
import React from 'react'
import './NewSection.css'

function NewSection() {
  return (
    <section className="new-section">
      <div className="container">
        <h2>Your Title</h2>
        <p>Your content here</p>
      </div>
    </section>
  )
}

export default NewSection
```

2. Create `src/components/NewSection.css`

3. Import in `src/App.jsx`:
```jsx
import NewSection from './components/NewSection'

// Add to App component:
<NewSection />
```

### Change Logo/Images

1. Add image to `public/` folder
2. Use in components:
```jsx
<img src="/your-image.png" alt="Description" />
```

### Add New Page

1. Create component in `src/components/`
2. Update routing if needed
3. Add navigation link in Footer

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "npm command not found" | Install Node.js from nodejs.org |
| "Port 5173 already in use" | Use `npm run dev -- --port 3000` |
| Changes not showing | Clear browser cache (Ctrl+Shift+Delete) |
| Build errors | Delete `node_modules/` and run `npm install` again |
| Deployment fails | Check all required environment variables |

## Next Steps

1. ✅ Local development working
2. ⬜ Update all content and links
3. ⬜ Test on mobile device
4. ⬜ Deploy to production
5. ⬜ Set up analytics (Google Analytics)
6. ⬜ Monitor user interactions
7. ⬜ Track driver app downloads

## Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev/guide/)
- [CSS Reference](https://developer.mozilla.org/en-US/docs/Web/CSS)
- [Deployment Guide](./DEPLOYMENT.md)
- [App Integration Guide](./APP_INTEGRATION.md)

## Need Help?

1. Check [README.md](./README.md) for detailed info
2. Review [APP_INTEGRATION.md](./APP_INTEGRATION.md) for app compatibility
3. See [DEPLOYMENT.md](./DEPLOYMENT.md) for hosting options
4. Check error messages in terminal
5. Search on [Stack Overflow](https://stackoverflow.com) with the error message

---

**Happy Coding! 🚀**
