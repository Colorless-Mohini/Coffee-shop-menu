# Colorless Coffee — Landing Page

React + Vite single-page landing for a specialty coffee bar, built with Material UI and the Figtree font. Highlights the “Lunar Bloom” signature cup, menu, experience details, and a “Reserve a pour” form.

## Quick start

```bash
npm install
npm run dev   # starts Vite (defaults to http://localhost:5173 or next open port)
```

## Production build

```bash
npm run build   # outputs to dist/
```

## Tech

- React 19 + Vite
- Material UI components/theme
- Google Font: Figtree

## Structure

- `src/App.jsx` — full page layout (hero, special coffee, experience, menu, reservation, testimonials, footer)
- `src/index.css` — global font import and background treatment
- `src/main.jsx` — theme provider and baseline setup

## Deploying

Any static host that serves `dist/` works (e.g., Vercel, Netlify, GitHub Pages). Build with `npm run build`, then deploy the contents of `dist/`.
