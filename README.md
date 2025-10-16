# AgeTwin — Arabic-first Age Calculator (Hijri ↔ Gregorian)

Production-ready Next.js (App Router) + TypeScript app that calculates age in Gregorian and civil Hijri (approximate). Statically exported for Netlify free tier. No external APIs.

## Features
- Arabic-first RTL, English toggle with persistence
- Accurate Gregorian age; Hijri age (civil/arithmetical approximation)
- Total days/hours lived
- Technical SEO (metadata, OpenGraph/Twitter, JSON-LD, sitemap, robots)
- AdSense placeholders (commented)

## Quick start
```bash
npm i
npm run dev
```
Open `http://localhost:3000`.

## Build & Export (Static)
```bash
npm run export
```
Output is in `out/` (configured by `next.config.mjs`).

## Netlify Deployment
- Add a new site from Git repository
- Build command: `npm run export`
- Publish directory: `out`
- `netlify.toml` is included

## AdSense (after approval)
In `app/layout.tsx` head, uncomment the AdSense loader and set your client ID:
```html
<!-- AdSense (enable after approval)
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=YOUR-CLIENT-ID" crossorigin="anonymous"></script>
-->
```
In `components/AdSlot.tsx`, replace placeholders with your ad slot and enable.

## Tests
```bash
npm test
```

## Disclaimer
Hijri is civil/arithmetical approximation; official calendars (e.g., Umm al-Qura) may differ by ~1 day.


