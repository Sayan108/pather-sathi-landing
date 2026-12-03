# Pather Sathi - Landing Page & Marketing Site

A modern, responsive landing page for the Pather Sathi ride-sharing platform. This site showcases the driver app and provides CTAs for users to download and join the platform.

## Features

- 🎨 Modern, responsive design optimized for mobile and desktop
- 📱 Direct app download CTAs to Google Play Store
- ✨ Interactive components (FAQ accordion, smooth scrolling)
- 🚀 Built with React + Vite for fast performance
- 📊 Complete landing page sections:
  - Hero section with app download CTA
  - Features showcase
  - How it works (4-step process)
  - Prominent download section
  - FAQ accordion
  - Footer with links

## Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **CSS**: Custom CSS with CSS modules
- **Package Manager**: npm

## Project Structure

```
pather-sathi-landing/
├── src/
│   ├── components/
│   │   ├── Hero.jsx & Hero.css
│   │   ├── Features.jsx & Features.css
│   │   ├── HowItWorks.jsx & HowItWorks.css
│   │   ├── DownloadCTA.jsx & DownloadCTA.css
│   │   ├── FAQ.jsx & FAQ.css
│   │   └── Footer.jsx & Footer.css
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Sayan108/pather-sathi-landing.git
cd pather-sathi-landing
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint (if configured)

## Building for Production

```bash
npm run build
```

The optimized files will be in the `dist/` directory.

## Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Then drag & drop the dist folder to Netlify
```

### Deploy to GitHub Pages

Update `vite.config.js` and push to your GitHub repo. Enable GitHub Pages in repository settings.

## Customization

### Update App Links

Edit the Play Store and App Store links in the following files:
- `src/components/Hero.jsx`
- `src/components/DownloadCTA.jsx`
- `src/components/Footer.jsx`

Replace:
```javascript
https://play.google.com/store/apps/details?id=com.pathersathi.driver
```

### Modify Colors

Edit the CSS variables in `src/App.css`:
```css
:root {
  --primary-color: #0066cc;
  --secondary-color: #00cc66;
  --accent-color: #ff6b35;
  /* ... other variables */
}
```

### Update Content

Edit the content directly in each component:
- `src/components/Hero.jsx` - Main headline and subtitle
- `src/components/Features.jsx` - Feature list
- `src/components/HowItWorks.jsx` - Step-by-step process
- `src/components/FAQ.jsx` - FAQ items

## Features Explained

### Hero Section
- Eye-catching headline with app download CTA
- Phone mockup showing app preview
- Key statistics badges

### Features Section
- 6 key features displayed as cards
- Hover effects and animations
- Responsive grid layout

### How It Works
- 4-step onboarding process
- Visual flow with arrows
- Clear action items

### Download CTA
- Multiple download options:
  - Google Play Store (Android)
  - App Store (iOS - Coming Soon)
  - Direct APK download link
- Key benefits list

### FAQ Section
- Expandable accordion-style FAQ
- 6 common questions and answers
- Smooth animations

### Footer
- Company information
- Quick navigation links
- Social media links
- Download app links
- Legal links (Privacy, Terms, etc.)

## Mobile Responsiveness

The site is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Integration with Pather Sathi Apps

### Driver App Compatibility

This landing page is designed to work seamlessly with:
- **Capacitor-based Driver App** (Android APK)
- Existing rider app on Play Store
- Both apps use the same backend API

### How to Ensure App Compatibility

1. **Update Play Store Links**: Make sure the Google Play Store link points to the correct package ID
2. **Test Deep Linking**: Create a custom scheme (e.g., `pathersathi://`) to link from web to app
3. **API Compatibility**: Ensure landing page uses the same API endpoints as the driver app

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@pathersathi.com or open an issue in the repository.

## Roadmap

- [ ] Add blog section
- [ ] Add customer testimonials/reviews
- [ ] Add live chat support widget
- [ ] Add multi-language support
- [ ] Add analytics integration (Google Analytics, Mixpanel)
- [ ] Add email newsletter signup
- [ ] Add video tutorials
- [ ] Dark mode support

## Credits

Made with ❤️ for Pather Sathi drivers and riders.
