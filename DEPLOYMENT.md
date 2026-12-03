# Deployment Guide for Pather Sathi Landing Page

This guide covers how to deploy your landing page to various platforms.

## Prerequisites

- Node.js v16 or higher
- npm or yarn
- Git
- Project built successfully (`npm run build`)

## Deployment Options

### 1. Vercel (Recommended - Easiest)

Vercel is optimized for Vite applications and offers the best performance.

#### Steps:

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. Follow the prompts and your site will be live!

#### Customization:

Create a `vercel.json` file in the root:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist"
}
```

### 2. Netlify

#### Option A: Using Netlify CLI

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Build the project:
```bash
npm run build
```

3. Deploy:
```bash
netlify deploy --prod --dir=dist
```

#### Option B: Git Integration (Recommended)

1. Push your code to GitHub/GitLab
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Build command: `npm run build`
6. Publish directory: `dist`
7. Click Deploy

### 3. GitHub Pages

1. Update `vite.config.js`:
```javascript
export default {
  base: '/pather-sathi-landing/',  // Your repo name
  // ... other config
}
```

2. Add deploy script to `package.json`:
```json
{
  "scripts": {
    "build": "vite build",
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

3. Install gh-pages:
```bash
npm install -D gh-pages
```

4. Deploy:
```bash
npm run deploy
```

### 4. AWS S3 + CloudFront

#### Steps:

1. Create an S3 bucket
2. Build the project: `npm run build`
3. Upload `dist` folder to S3:
```bash
aws s3 sync dist/ s3://your-bucket-name --delete
```

4. Set up CloudFront distribution
5. Configure SSL certificate

### 5. Docker Deployment

Create a `Dockerfile` in the root:

```dockerfile
# Build stage
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=build /app/dist ./dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

Build and run:
```bash
docker build -t pather-sathi-landing .
docker run -p 3000:3000 pather-sathi-landing
```

## Domain Configuration

### For All Platforms:

1. Register domain (e.g., pathersathi.com)
2. Update DNS records to point to your hosting provider
3. Enable HTTPS/SSL certificate

### Example DNS Records:

```
Type    Name    Value
A       @       Your-Provider-IP-Address
CNAME   www     your-deployed-site.vercel.app
```

## Environment Variables

Create a `.env.local` file (not committed to git):

```
VITE_API_URL=https://api.pathersathi.com
VITE_PLAY_STORE_URL=https://play.google.com/store/apps/details?id=com.pathersathi.driver
VITE_APP_STORE_URL=https://apps.apple.com/app/pather-sathi/id...
```

## Post-Deployment Checklist

- [ ] Site loads successfully
- [ ] All links work
- [ ] Forms submit correctly
- [ ] Download CTAs point to correct app stores
- [ ] Mobile responsiveness verified
- [ ] SEO meta tags present
- [ ] Analytics tracking setup
- [ ] Error pages configured
- [ ] Redirects configured (if needed)
- [ ] HTTPS enabled
- [ ] Performance optimized

## Performance Optimization

After deployment, optimize further:

1. **Enable Compression**:
   - Gzip compression (auto on most platforms)
   - Brotli compression (for better compression)

2. **Image Optimization**:
   - Use WebP format where possible
   - Lazy load images
   - Use responsive images

3. **Caching**:
   - Set long cache headers for static files
   - Configure CDN cache rules

4. **Monitoring**:
   - Set up Google Analytics
   - Monitor with Vercel/Netlify analytics
   - Track error rates

## Continuous Deployment (CI/CD)

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - run: npx vercel --prod --token ${{ secrets.VERCEL_TOKEN }}
```

## Troubleshooting

### Site not loading
- Check if build succeeded
- Verify domain/DNS settings
- Check browser console for errors

### Slow performance
- Analyze with Lighthouse
- Optimize images
- Check bundle size with `npm run build -- --analyze`

### App links not working
- Verify correct Play Store package ID
- Test links on actual devices
- Check if app is published in store

## Support

For deployment issues:
1. Check platform-specific documentation
2. Review error logs
3. Open an issue on GitHub
