# VANTA · Esports Landing Page

A modern, fully responsive esports landing page built with **Vite + React + Tailwind CSS**.
Runs on **http://localhost:5173**.

## Sections
- Hero with animated grid, scanline, live badge, and floating next-match card
- Tournament / event highlights (featured + grid)
- Team / player showcase with pointer-tilt cards
- Match schedule with live/upcoming/win states
- Statistics + achievements with scroll-triggered count-up animation
- Sponsors / partners (infinite marquee + tiered grid)
- Call-to-action signup + footer

## Run it

You need [Node.js](https://nodejs.org) 18+ installed.

```bash
npm install
npm run dev
```

Then open **http://localhost:5173** (it opens automatically).

## Build for production

```bash
npm run build
npm run preview
```

## Notes
- Images load from Unsplash. If one fails (e.g. offline), it falls back to a branded
  gradient so the layout never breaks.
- Fonts (Chakra Petch, Inter, JetBrains Mono) load from Google Fonts.
- Respects `prefers-reduced-motion`.
- All content is fictional and for demonstration only.
