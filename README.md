# Deliverance Church Ndagani — Website + Admin Dashboard

React + TypeScript + Tailwind (website) and a small Node/Express server (admin dashboard, content storage,
photo uploads, contact messages).

## 1. Run it on your computer

1. Install Node.js 18 or newer from https://nodejs.org
2. In this folder, run:

```
npm install
npm run dev
```

3. Open http://localhost:5173 — that is the website.
4. Open http://localhost:5173/admin — that is the admin dashboard.

**First sign-in:** the first time the server starts, it creates the admin account and prints the
username and a random password in the terminal (look for the box that says "FIRST RUN").
Sign in, then change the password under **Account & Backup**.
Forgot it? Delete `server/data/admin.json` and restart — a new one is printed.

## 2. What the admin can edit

Everything on the public site, with no coding:

| Section | What it controls |
| --- | --- |
| Site Settings | Church name, phone, email, address, Google Map, social links, footer text |
| Photos & Banners | Homepage hero, welcome photo, About photo, scripture background, page banners (upload from computer or phone) |
| Home Page Text | Headlines and messages on the homepage |
| About Page | Who we are, story, vision, mission |
| Scripture Verse | The verse on the homepage |
| Service Times | Add / edit / delete / reorder |
| Ministries | Add / edit / delete / reorder, with photo and icon |
| Sermons | Add with a YouTube link (thumbnail and player are automatic) |
| Events | Add / edit / delete, with date, banner photo and type |
| Leadership, Core Values | Add / edit / delete / reorder |
| Giving Details | M-Pesa and bank details |
| Messages | Inbox for the Contact page form (mark read, delete) |
| Account & Backup | Change password, download / restore a backup |

Tip: in headline fields, put *asterisks* around a word to show it in gold italic.

## 3. Put it online (needs a Node.js host)

Because the admin saves changes on a server, the site can no longer be hosted on "static only" hosting
(plain Netlify drag-and-drop, GitHub Pages). Use a host that runs Node.js: Render, Railway, Fly.io,
a VPS (DigitalOcean, Hetzner, …) or a cPanel host with "Setup Node.js App".

On the host:

```
Build command:  npm install && npm run build
Start command:  npm start
```

Set the environment variables listed in `.env.example` (at minimum `NODE_ENV`, `ADMIN_USERNAME`,
`ADMIN_PASSWORD`, `DATA_DIR`, and `TRUST_PROXY=1` + `COOKIE_SECURE=true` when the site uses HTTPS).

### IMPORTANT — keep your data safe

All edits, uploaded photos and messages are stored in the folder given by `DATA_DIR`
(default `server/data`).

* Many free hosts **erase their disk on every restart or redeploy**. Use a host with a **persistent disk /
  volume**, mount it, and set `DATA_DIR` to its path (for example `/data`). Without this you will lose edits.
* Download a backup from **Account & Backup** before big changes. (The backup file holds text and settings;
  uploaded photos live in `DATA_DIR/uploads`, so back that folder up too.)

## 4. Security notes

* Passwords are stored hashed; sessions use secure, HTTP-only cookies; login attempts are rate-limited.
* Every save is validated on the server: unsafe links (e.g. `javascript:`) are removed, only JPG / PNG /
  WebP / GIF images up to 6 MB are accepted.
* Use a long, unique admin password and HTTPS in production.

## 5. Project layout

```
server/index.js            Express API (login, content, uploads, messages, backup)
src/data/default-content.json   Starting content (used before anything is edited)
src/pages/                 Public pages
src/admin/                 Admin dashboard (schema.ts lists every editable field)
src/components/            Shared layout, cards and UI
```

To add a new editable field: add it to `src/data/default-content.json`, `src/data/types.ts`,
and the matching entry in `src/admin/schema.ts`; then use it in the page.
