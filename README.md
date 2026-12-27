# Mark Albert — Portfolio

Modern, mobile-first, bilingual (English / Arabic with automatic LTR/RTL switching) portfolio website built with Next.js (App Router), TypeScript, Tailwind CSS, and `lucide-react`.

## Updating Projects

All project titles, URLs, statuses, `deviceType` (`'desktop' | 'mobile'`), `accentGlow`, screenshots, categories, and EN/AR copy live in:

- [`src/data/projects.ts`](src/data/projects.ts)

General UI copy and contact links (WhatsApp, Email, GitHub) live in:

- [`src/data/content.ts`](src/data/content.ts)

## Project Screenshots (`public/projects/`)

Mobile apps (rendered in a centered smartphone mockup frame with ambient brand glow):
- `carz-wash.jpg`
- `fibers-club.jpg`
- `active-fitness.jpg`
- `yalla-cyber.jpg`

Desktop websites (rendered inside a uniform 16:9 showcase frame):
- `joy-rental.webp`
- `cio-trattoria.webp`
- `pepenero.webp`
- `nero-fragrances.webp`
- `baby-store.webp`

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm start
```
