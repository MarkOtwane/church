# Deliverance Church Ndagani — Website

React + TypeScript + Tailwind CSS + React Router + Lucide icons (built with Vite).

## Run locally

1. Install Node.js (version 18 or newer) from https://nodejs.org
2. Open a terminal in this folder and run:

```
npm install
npm run dev
```

3. Open the address shown (usually http://localhost:5173).

## Build for hosting

```
npm run build
```

This creates a `dist` folder. Upload that folder to any static host (Netlify, Vercel, Cloudflare Pages, etc.).

## Edit the content

Almost everything is in `src/data/site.ts`: service times, contacts, ministries, sermons,
events, leaders, giving details, social links and the Google Maps embed URL.
Items in [square brackets] are placeholders to replace.

Photos: put image files in `public/images/` and set their paths in `src/data/site.ts`
(for example `image: '/images/worship.jpg'`).
