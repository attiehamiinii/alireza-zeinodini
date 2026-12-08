# Screenwriter Portfolio (React + Tailwind + Framer Motion)

Single-page cinematic portfolio. All content is mock data in `src/data.js`.

## Run locally
```bash
npm install
npm run dev
```

## Deploy to Netlify
- **Drag & drop:** `npm run build`, then drop the `dist/` folder onto app.netlify.com/drop
- **Git:** push to GitHub, "Add new site → Import from Git". `netlify.toml` already sets
  build command `npm run build` and publish dir `dist`.
- The contact form uses Netlify Forms (works automatically after deploy; submissions show
  up in the Netlify dashboard under Forms).

## Customise
- Name, bio, laurels, email: `src/data.js` → `site`
- The 6 projects: `src/data.js` → `projects` (palette + `motif` control the key art)
- Hero scene / scroll timing: `src/components/Hero.jsx`
