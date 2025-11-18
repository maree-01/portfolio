# 🚀 Free Portfolio Deployment Guide

## Option 1: GitHub Pages (Recommended - FREE)

### Step 1: Create GitHub Repository
1. Go to [GitHub.com](https://github.com) and create account if needed
2. Click "New repository"
3. Name it: `your-username.github.io` (replace with your GitHub username)
4. Make it **Public** (required for free GitHub Pages)
5. Check "Add a README file"
6. Click "Create repository"

### Step 2: Upload Your Portfolio
```bash
# In your Portfolio folder, run these commands:
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/yourusername/yourusername.github.io.git
git push -u origin main
```

### Step 3: Enable GitHub Pages
1. Go to your repository settings
2. Scroll to "Pages" section
3. Source: Deploy from a branch
4. Branch: main
5. Folder: / (root)
6. Save

**Your site will be live at: `https://yourusername.github.io`**

---

## Option 2: Netlify (Easy Drag & Drop - FREE)

### Step 1: Prepare Files
1. Open your Portfolio folder
2. Select ALL files (index.html, assets folder, resume.html, etc.)
3. Create a ZIP file of everything

### Step 2: Deploy to Netlify
1. Go to [Netlify.com](https://netlify.com)
2. Sign up with GitHub/Google/Email
3. Click "Add new site" → "Deploy manually"
4. Drag your ZIP file to the deploy area
5. Wait for deployment (1-2 minutes)

**Your site will be live at: `https://random-name-12345.netlify.app`**

You can change the domain name in Site settings.

---

## Option 3: Vercel (Professional - FREE)

### Step 1: Upload to GitHub (same as Option 1)
### Step 2: Deploy with Vercel
1. Go to [Vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"

**Your site will be live at: `https://portfolio-yourusername.vercel.app`**

---

## Option 4: Firebase Hosting (Google - FREE)

### Step 1: Install Firebase CLI
```bash
npm install -g firebase-tools
```

### Step 2: Deploy
```bash
# In your Portfolio folder:
firebase login
firebase init hosting
# Select "Use an existing project" or create new
# Public directory: . (current folder)
# Single-page app: No
firebase deploy
```

**Your site will be live at: `https://project-id.web.app`**

---

## 🎯 QUICKEST OPTION: Netlify Drag & Drop

1. Create ZIP of your Portfolio folder
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
3. Drag ZIP file
4. Get instant live URL!

---

## 📱 Share Your Portfolio

Once deployed, you can share:
- **Direct Link**: Your live portfolio URL
- **QR Code**: Use any QR generator with your URL
- **Social Media**: LinkedIn, Twitter, etc.
- **Email Signature**: Add your portfolio link
- **Resume**: Include the live URL

---

## 🔧 Custom Domain (Optional)

Most platforms allow custom domains:
1. Buy domain from Namecheap/GoDaddy (~$10/year)
2. Point DNS to your hosting platform
3. Enable HTTPS (usually automatic)

**Example**: `www.mareeswari.dev`