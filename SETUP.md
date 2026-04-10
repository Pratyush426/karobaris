# Installation & Setup Guide

Quick start to get NagarLoop UI running locally on your machine.

---

## Prerequisites

Ensure you have installed:
- **Node.js** 16+ ([Download](https://nodejs.org/))
- **npm** or **yarn** (comes with Node.js)
- **Git** (optional, for version control)

Check your versions:
```bash
node --version
npm --version
```

---

## Option 1: Local Development (Recommended)

### Step 1: Install Dependencies

```bash
cd  your-project-path/new
npm install
```

This installs:
- React & React DOM
- Tailwind CSS
- Lucide React Icons
- Vite (development server)

### Step 2: Start Development Server

```bash
npm run dev
```

You should see:
```
VITE v4.x.x  ready in xxx ms

➜  Local:   http://localhost:3000/
➜  Press h to show help
```

Open your browser to `http://localhost:3000` and you should see the NagarLoop website!

### Step 3: Make Changes

Edit `NagarLoop.jsx`, save the file, and your browser will automatically refresh. No build step needed!

### Step 4: Build for Production

When ready to deploy:

```bash
npm run build
```

This creates an optimized `dist/` folder with all static files ready for deployment.

---

## Option 2: Deploy to Vercel (Easiest)

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial NagarLoop UI"
git remote add origin https://github.com/yourusername/nagarloop-ui
git push -u origin main
```

### Step 2: Create Vercel Account

1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "New Project"
4. Select your GitHub repository
5. Click "Deploy"

Your site will be live at `https://yourproject.vercel.app` automatically!

---

## Option 3: Deploy to Netlify

### Step 1: Build the Project

```bash
npm run build
```

### Step 2: Connect to Netlify

1. Go to [netlify.com](https://netlify.com)
2. Drag & drop the `dist/` folder, or
3. Connect your GitHub repo for automatic deployments

---

## Option 4: Deploy to Your Own Server

### Step 1: Build

```bash
npm run build
```

### Step 2: Upload to Server

Upload the `dist/` folder to your web server or hosting provider:

```bash
# Using FTP, SCP, or your hosting provider's interface
scp -r dist/* user@yourserver.com:/var/www/nagarloop
```

### Step 3: Configure Web Server

**For Apache (.htaccess):**
```
<IfModule mod_rewrite.c>
  RewriteEngine  on
  RewriteCond    %{SCRIPT_FILENAME} !-f
  RewriteCond    %{SCRIPT_FILENAME} !-d
  RewriteRule    ^(.*)$ index.html [L]
</IfModule>
```

**For Nginx (nginx.conf):**
```
server {
  listen 80;
  server_name yourdomain.com;
  root /var/www/nagarloop;
  
  location / {
    try_files $uri $uri/ /index.html;
  }
}
```

---

## Environment Variables (Optional)

Create a `.env` file for API keys:

```env
VITE_API_URL=https://your-api.com
VITE_GA_ID=UA-XXXX-Y
```

Use in code:
```jsx
const apiUrl = import.meta.env.VITE_API_URL;
```

---

## Troubleshooting

### Port Already in Use

If `localhost:3000` is busy:

```bash
npm run dev -- --port 3001
```

### Node Modules Issues

Remove and reinstall:

```bash
rm -rf node_modules package-lock.json
npm install
```

### Tailwind Styles Not Showing

Verify `index.css` is imported in `main.jsx`:

```jsx
import './index.css';
```

And Tailwind directives are in `index.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Build Fails

Check for syntax errors:

```bash
npm run build
```

Look for the error message and fix the issue in `NagarLoop.jsx`.

---

## Performance Optimization

### 1. Code Splitting (for larger projects)

```jsx
import { lazy, Suspense } from 'react';

const HeroSection = lazy(() => import('./sections/Hero'));

// Use with Suspense
<Suspense fallback={<div>Loading...</div>}>
  <HeroSection />
</Suspense>
```

### 2. Image Optimization

Use Next.js Image component:

```jsx
import Image from 'next/image';

<Image 
  src="/hero.jpg"
  alt="Hero"
  width={1200}
  height={600}
  priority
/>
```

### 3. Enable Compression on Server

**Nginx:**
```
gzip on;
gzip_types text/plain text/css text/javascript application/json;
gzip_min_length 1000;
```

---

## Monitoring & Analytics

### Add Google Analytics

Install:
```bash
npm install react-ga
```

In `main.jsx`:
```jsx
import ReactGA from 'react-ga';

ReactGA.initialize('G-XXXXXXXXXX');
ReactGA.pageview(window.location.pathname);
```

### Add Sentry Error Tracking

Install:
```bash
npm install @sentry/react
```

In `main.jsx`:
```jsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "https://your-dsn@sentry.io/project",
  environment: process.env.NODE_ENV,
});
```

---

## Database & Backend (Optional)

To connect to a backend API:

```jsx
const [data, setData] = useState(null);

useEffect(() => {
  fetch('https://api.yourserver.com/data')
    .then(res => res.json())
    .then(data => setData(data));
}, []);
```

Or use a library like `axios`:

```bash
npm install axios
```

```jsx
import axios from 'axios';

axios.get('https://api.yourserver.com/data')
  .then(res => setData(res.data));
```

---

## Next Steps

1. **Customize Content** - Edit sections with your own copy
2. **Add Images** - Replace placeholder icons with real graphics
3. **Connect APIs** - Link buttons to forms, emails, or services
4. **Set Up Analytics** - Track user behavior
5. **Launch!** - Deploy to production

---

## Support

- Documentation: See `README.md` and `DESIGN_SYSTEM.md`
- Customization: See `CUSTOMIZATION.md`
- Issues: Check the error messages in your terminal and browser console

---

**Happy deploying! 🚀**
