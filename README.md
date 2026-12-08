# Nik Muhammad Lutfi — Portfolio

Personal portfolio website. Vue 3 + Vite, teal theme, no backend.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
```

## Edit the content

Everything you see on the site is in **`src/data/profile.js`**: name, experience, projects, skills, education and contact links. Change that file, and the site updates.

Colours and fonts are CSS variables at the top of **`src/style.css`**.

## Before going live

- [ ] Add your photo as `public/photo.jpg`, then set `photo: 'photo.jpg'` in `profile.js`
- [ ] Add your CV as `public/cv.pdf`, then set `cv: 'cv.pdf'`
- [ ] Fill in `contact.linkedin` and `contact.github`
- [ ] Check with Curamed that the Curamed project descriptions are OK to publish

## Deploy to GitHub Pages (free)

1. Create a GitHub repo (e.g. `portfolio`) and push this folder to the `main` branch.
2. In the repo: **Settings → Pages → Source: GitHub Actions**.
3. Every push to `main` builds and deploys automatically (`.github/workflows/deploy.yml`).
4. The site will be at `https://<your-username>.github.io/portfolio/`.

Tip: name the repo `<your-username>.github.io` to get the shorter address `https://<your-username>.github.io/`.

## Other hosts

Vercel or Netlify: import the repo, build command `npm run build`, output folder `dist`.
