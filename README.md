# Personal Portfolio

A single-page interactive timeline chronicling my journey across cybersecurity, Linux systems, infrastructure, AI engineering, and software development.

## Stack

- React 19
- Vite 8
- GSAP (ScrollTrigger)
- Oxlint

## Scripts

```bash
pnpm install      # Install dependencies
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm preview      # Preview production build locally
pnpm lint         # Run Oxlint
```

## Project Structure

- `index.html` — Document metadata, fonts, and root entry point
- `public/favicon.svg` — Site favicon
- `src/main.jsx` — Application bootstrap
- `src/App.jsx` — Root component
- `src/Timeline.jsx` — Scroll-animated timeline component
- `src/Timeline.css` — Timeline layout, theme, responsive, and reduced-motion styles
- `src/index.css` — Base global styles and reset
- `src/milestone.jsx` — Timeline milestone data
