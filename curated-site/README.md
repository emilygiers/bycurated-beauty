# CuRated — Your Beauty & Wellness Platform

## 🚀 Quick Start: Getting Your Site Live

### Step 1: Create a GitHub account
1. Go to https://github.com and sign up (free)
2. Verify your email

### Step 2: Upload this project to GitHub
1. Click the **+** button (top right) → **New repository**
2. Name it `curated-site`
3. Keep it **Public**
4. Click **Create repository**
5. On the next page, click **"uploading an existing file"**
6. Drag and drop ALL the files and folders from this project
7. Click **Commit changes**

### Step 3: Deploy on Netlify (free)
1. Go to https://app.netlify.com and sign up with your GitHub account
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose **GitHub** → Select your `curated-site` repository
4. Netlify will auto-detect the Hugo settings from `netlify.toml`
5. Click **Deploy site**
6. Wait ~1 minute — your site is LIVE! 🎉

Your URL will be something like `random-name.netlify.app`. You can change it:
- Go to **Site settings** → **Change site name** → type `curated` (if available)
- Your site becomes `curated.netlify.app`

---

## ✍️ How to Write New Blog Posts

### Method 1: Directly on GitHub (easiest)
1. Go to your repository on GitHub
2. Navigate to `content/blog/`
3. Click **Add file** → **Create new file**
4. Name it something like `my-new-post.md`
5. Copy this template and fill it in:

```markdown
---
title: "Your Post Title Here"
date: 2026-04-08
categories: ["Skincare"]
tags: ["your", "tags", "here"]
author: "CuRated"
subtitle: "A brief description of your post."
draft: false
---

Write your article here using Markdown.

## Use Headings Like This

Regular paragraphs are just text.

**Bold text** for emphasis.
*Italic text* for softer emphasis.

> Blockquotes look like this.

- Bullet points
- Work like this

1. Numbered lists
2. Work like this
```

6. Click **Commit changes**
7. Netlify will automatically rebuild your site in ~1 minute!

### Available Categories
Use these in your posts (or create new ones):
- Skincare
- Makeup
- Self-Care
- Haircare
- Clean Beauty
- Reviews
- Body Care
- Wellness

---

## 📁 Project Structure

```
curated-site/
├── content/
│   ├── blog/           ← Your blog posts go here
│   │   ├── _index.md
│   │   ├── evening-routine.md
│   │   ├── serums-under-30.md
│   │   └── morning-habits.md
│   └── about/
│       └── index.md    ← Your about page
├── layouts/
│   ├── _default/       ← Base templates
│   ├── blog/           ← Blog-specific templates
│   └── partials/       ← Reusable components (nav, footer, etc.)
├── static/
│   ├── css/style.css   ← All your styles
│   └── js/main.js      ← Animations & interactivity
├── archetypes/
│   └── blog.md         ← Template for new blog posts
├── hugo.toml           ← Site configuration
├── netlify.toml        ← Deployment settings
└── README.md           ← This file!
```

---

## 🎨 Your Brand

- **Colours:** Dark Ruby (#70000E), Dark Scarlet (#4C0011), Raspberry Soda (#C46B7C), Peach Blush (#E8AEAD), Bitter Chocolate (#3E2723), Mother of Pearl (#E5D5C0)
- **Fonts:** Cormorant Garamond (serif) + Outfit (sans-serif)
- **Vibe:** Clean, minimal, Glossier-inspired

---

## 💡 Tips

- Set `draft: false` when you want a post to be visible
- Set `draft: true` to hide a post while you're still writing it
- Posts are ordered by date — newest first
- Images: add image files to `static/images/` and reference them as `/images/your-image.jpg`
- Every time you push changes to GitHub, Netlify rebuilds automatically

---

## 🔮 Coming Later
- Community features (Phase 2)
- Product shop / affiliate links (Phase 3)
- Dropshipping integration (Phase 4)

Made with ♥ for CuRated
