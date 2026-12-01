# Model Portfolio — Responsive Next.js Website

## Requirements
- Node.js 20.9+ (Node 22 LTS recommended)
- npm

## Start
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Replace photos
The local SVG files in `public/images/` are **illustrated placeholders**, not real photographs.
Place your JPG or PNG photos in `public/images/`, then edit the paths in `src/data/site.ts` (e.g. `heroMain: '/images/hero-main.jpg'`).
All text, measurements and social links are also editable in `src/data/site.ts`.

## Layout and animation
- Desktop, tablet and mobile layouts are implemented in `src/app/globals.css`.
- The headshots and lifestyle galleries use two identical photo groups and a CSS translateX(-50%) loop, with matched spacing at the group boundary.
- Hover pauses the galleries on pointer devices; click opens a photo viewer.
- Custom cursor appears on desktop fine-pointer devices only.
- Lenis provides smooth wheel scrolling except when reduced motion is requested.
- Contact form opens the visitor's email app; it does not send email directly from a server.

## Build
```bash
npm run build
```
