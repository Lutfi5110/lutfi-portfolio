# Project: personal portfolio for Nik Muhammad Lutfi

Static single-page portfolio. Vue 3 (`<script setup>`) + Vite. No router, no backend, no UI library.

## Structure
- `src/data/profile.js`: ALL content. Change text here, never hard-code copy in components.
- `src/components/`: one component per section (NavBar, HeroSection, GlanceGrid, ExperienceSection, ProjectsSection, SkillsSection, AboutSection, ContactSection).
- `src/style.css`: theme tokens (CSS variables, teal palette) and shared classes (`.wrap`, `.section`, `.btn`, `.tag`).
- `.github/workflows/deploy.yml`: GitHub Pages deploy on push to `main`.

## Rules
- Keep the teal theme: use the CSS variables, don't add new hex colours in components.
- Content must stay true to the CV: roles, dates and project claims. The products belong to the companies; describe Lutfi's role and part, never claim ownership of a company product.
- Never publish the phone number, home address or referee details. Email only.
- No source-code links to company projects (private repos).
- Must work at 360px wide and respect `prefers-reduced-motion`.
- `vite.config.js` uses `base: './'` so the build works on GitHub Pages sub-paths: keep it.

## Commands
- `npm run dev`, `npm run build`, `npm run preview`
