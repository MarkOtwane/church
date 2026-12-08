/**
 * Deliverance Church Ndagani — backend
 * Small Express server that:
 *   - stores the website content (JSON file) and serves it to the public site
 *   - lets the signed-in admin edit every section, upload images and read contact messages
 *   - serves the built website (dist/) in production
 *
 * All data lives in server/data (or the folder set in DATA_DIR). Back that folder up.
 */
import express from 'express';
import cookieParser from 'cookie-parser';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import multer from 'multer';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(__dirname, 'data'));
const UPLOAD_DIR = path.join(DATA_DIR, 'uploads');
const DIST_DIR = path.join(ROOT, 'dist');
const PORT = Number(process.env.PORT || 3001);
const PROD = process.env.NODE_ENV === 'production';

const CONTENT_FILE = path.join(DATA_DIR, 'content.json');
const ADMIN_FILE = path.join(DATA_DIR, 'admin.json');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');
const SECRET_FILE = path.join(DATA_DIR, 'secret.txt');

fs.mkdirSync(UPLOAD_DIR, { recursive: true });

/* ------------------------------ file helpers ------------------------------ */

const readJson = (file, fallback) => {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return fallback;
  }
};

const writeJson = (file, data) => {
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
  fs.renameSync(tmp, file); // atomic replace so a crash never leaves a half-written file
};

const newId = () => crypto.randomBytes(5).toString('hex');

const defaults = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'src', 'data', 'default-content.json'), 'utf8'),
);
const SECTIONS = Object.keys(defaults);

/* --------------------------------- secrets -------------------------------- */

function getSecret() {
  if (process.env.JWT_SECRET) return process.env.JWT_SECRET;
  if (fs.existsSync(SECRET_FILE)) return fs.readFileSync(SECRET_FILE, 'utf8').trim();
  const s = crypto.randomBytes(48).toString('hex');
  fs.writeFileSync(SECRET_FILE, s, { mode: 0o600 });
  return s;
}
const SECRET = getSecret();

function ensureAdmin() {
  if (fs.existsSync(ADMIN_FILE)) return;
  const username = process.env.ADMIN_USERNAME || 'admin';
  let password = process.env.ADMIN_PASSWORD;
  const generated = !password;
  if (!password) password = crypto.randomBytes(9).toString('base64url');
  writeJson(ADMIN_FILE, {
    username,
    passwordHash: bcrypt.hashSync(password, 10),
    tokenVersion: 1,
  });
  if (generated) {
    const line = '='.repeat(62);
    console.log(`\n${line}\n  FIRST RUN — admin account created`);
    console.log(`  Username: ${username}`);
    console.log(`  Password: ${password}`);
    console.log('  Sign in at /admin and change this password under "Account".');
    console.log(`  (Lost it? Delete ${ADMIN_FILE} and restart to get a new one.)`);
    console.log(`${line}\n`);
  } else {
    console.log(`Admin account created for "${username}" using ADMIN_PASSWORD.`);
  }
}
ensureAdmin();

const loadAdmin = () => readJson(ADMIN_FILE, null);

/* --------------------------------- content -------------------------------- */

const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);

function mergeDefaults(base, stored) {
  if (!isObj(base) || !isObj(stored)) return stored ?? base;
  const out = { ...base };
  for (const k of Object.keys(stored)) out[k] = isObj(base[k]) ? mergeDefaults(base[k], stored[k]) : stored[k];
  return out;
}

function loadContent() {
  const stored = readJson(CONTENT_FILE, {});
  const out = {};
  for (const k of SECTIONS) {
    out[k] = stored[k] === undefined ? defaults[k] : isObj(defaults[k]) ? mergeDefaults(defaults[k], stored[k]) : stored[k];
  }
  return out;
}

/* ------------------------------- sanitising ------------------------------- */
// Everything an admin saves passes through here, so a typo or a pasted bad link
// can never put unsafe URLs or oddly-shaped data on the public site.

const MAX_STR = 20000;
const ICONS = new Set(['baby', 'zap', 'shield', 'heart', 'music', 'flame', 'globe']);
const LINK_KEYS = new Set(['watchUrl', 'facebook', 'youtube', 'instagram', 'whatsapp']);
const IMAGE_KEYS = new Set(['image', 'hero', 'welcome', 'about', 'scripture', 'banner']);

class BadInput extends Error {}
const bad = (msg) => new BadInput(msg);

const clean = (v) => String(v ?? '').replace(/\u0000/g, '').slice(0, MAX_STR).trim();

function safeLink(v) {
  v = clean(v);
  if (!v || v === '#') return v;
  if (/^(https?:\/\/|mailto:|tel:)/i.test(v)) return v;
  if (/^[\w-]+(\.[\w-]+)+(\/|$)/.test(v)) return `https://${v}`;
  return '';
}
function safeImage(v) {
  v = clean(v);
  if (!v) return '';
  if (/^\/(uploads|images)\/[\w./-]+$/.test(v) && !v.includes('..')) return v;
  if (/^https:\/\/\S+$/i.test(v)) return v;
  return '';
}
function safeMap(v) {
  v = clean(v);
  if (!v) return '';
  const m = v.match(/src=["']([^"']+)["']/i); // allows pasting Google's whole <iframe> code
  const url = m ? m[1] : v;
  return /^https:\/\/(www\.google\.com|maps\.google\.com)\/maps/i.test(url) ? url : '';
}
function safeYoutube(v) {
  v = clean(v);
  if (!v) return '';
  const m = v.match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/);
  if (m) return m[1];
  return /^[\w-]{11}$/.test(v) ? v : '';
}

function sanitizeLeaf(key, value) {
  if (typeof value === 'object' && value !== null) throw bad(`"${key}" must be text`);
  if (key === 'id') return clean(value).replace(/[^\w-]/g, '').slice(0, 40);
  if (key === 'mapEmbedUrl') return safeMap(value);
  if (key === 'youtubeId') return safeYoutube(value);
  if (key === 'icon') return ICONS.has(clean(value)) ? clean(value) : 'heart';
  if (key === 'date') return /^\d{4}-\d{2}-\d{2}$/.test(clean(value)) ? clean(value) : '';
  if (LINK_KEYS.has(key)) return safeLink(value);
  if (IMAGE_KEYS.has(key)) return safeImage(value);
  return clean(value);
}

function sanitize(value, template, key = '') {
  if (Array.isArray(template)) {
    if (!Array.isArray(value)) throw bad('Expected a list');
    if (value.length > 300) throw bad('Too many items (maximum 300)');
    const itemTemplate = template[0] ?? {};
    const seen = new Set();
    return value.map((item) => {
      const o = sanitize(item, itemTemplate);
      if (!o.id || seen.has(o.id)) o.id = newId();
      seen.add(o.id);
      return o;
    });
  }
  if (isObj(template)) {
    if (value !== undefined && !isObj(value)) throw bad('Expected an object');
    const src = value ?? {};
    const out = {};
    for (const k of Object.keys(template)) out[k] = sanitize(src[k], template[k], k);
    return out;
  }
  return sanitizeLeaf(key, value);
}

/* ---------------------------------- app ---------------------------------- */

const app = express();
app.disable('x-powered-by');
if (process.env.TRUST_PROXY) app.set('trust proxy', Number(process.env.TRUST_PROXY) || 1);

app.use((req, res, next) => {
  res.set({
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
  });
  next();
});
app.use(express.json({ limit: '2mb' }));
app.use(cookieParser());

function rateLimit({ windowMs, max, message }) {
  const hits = new Map();
  setInterval(() => {
    const now = Date.now();
    for (const [k, arr] of hits) {
      const fresh = arr.filter((t) => now - t < windowMs);
      fresh.length ? hits.set(k, fresh) : hits.delete(k);
    }
  }, windowMs).unref();
  return (req, res, next) => {
    const now = Date.now();
    const arr = (hits.get(req.ip) || []).filter((t) => now - t < windowMs);
    if (arr.length >= max) return res.status(429).json({ error: message });
    arr.push(now);
    hits.set(req.ip, arr);
    next();
  };
}
const loginLimit = rateLimit({ windowMs: 15 * 60_000, max: 10, message: 'Too many attempts. Please wait 15 minutes and try again.' });
const messageLimit = rateLimit({ windowMs: 60 * 60_000, max: 6, message: 'Too many messages sent. Please try again later.' });

const COOKIE = 'dcn_admin';
const cookieOpts = (req) => ({
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.COOKIE_SECURE === 'true' || (PROD && req.secure),
  maxAge: 7 * 24 * 3600 * 1000,
  path: '/',
});
const issueSession = (req, res, admin) =>
  res.cookie(COOKIE, jwt.sign({ u: admin.username, tv: admin.tokenVersion }, SECRET, { expiresIn: '7d' }), cookieOpts(req));

function auth(req, res, next) {
  const token = req.cookies?.[COOKIE];
  if (!token) return res.status(401).json({ error: 'Please sign in.' });
  try {
    const p = jwt.verify(token, SECRET);
    const admin = loadAdmin();
    if (!admin || p.tv !== admin.tokenVersion) throw new Error('stale');
    req.admin = admin;
    next();
  } catch {
    res.status(401).json({ error: 'Your session has expired. Please sign in again.' });
  }
}

// Every state-changing admin request must carry this header. Browsers will not add
// a custom header on a cross-site form post, which blocks cross-site request forgery.
function csrf(req, res, next) {
  if (req.get('X-Requested-With') !== 'dcn-admin') return res.status(403).json({ error: 'Forbidden' });
  next();
}

/* ------------------------------- public API ------------------------------- */

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.get('/api/content', (_req, res) => {
  res.set('Cache-Control', 'no-cache');
  res.json(loadContent());
});

app.post('/api/messages', messageLimit, (req, res) => {
  const b = req.body ?? {};
  if (clean(b.website)) return res.json({ ok: true }); // honeypot: bots fill this hidden field
  const name = clean(b.name).slice(0, 120);
  const email = clean(b.email).slice(0, 160);
  const phone = clean(b.phone).slice(0, 40);
  const topic = clean(b.topic).slice(0, 60);
  const message = clean(b.message).slice(0, 4000);
  if (!name || !message) return res.status(400).json({ error: 'Please enter your name and a message.' });
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  const list = readJson(MESSAGES_FILE, []);
  list.unshift({ id: newId(), createdAt: new Date().toISOString(), name, email, phone, topic, message, read: false });
  writeJson(MESSAGES_FILE, list.slice(0, 2000));
  res.status(201).json({ ok: true });
});

app.use(
  '/uploads',
  express.static(UPLOAD_DIR, { maxAge: '30d', immutable: true, index: false, dotfiles: 'deny' }),
);

/* -------------------------------- auth API -------------------------------- */

app.post('/api/login', loginLimit, (req, res) => {
  const { username = '', password = '' } = req.body ?? {};
  const admin = loadAdmin();
  const hash = admin?.passwordHash ?? '$2a$10$invalidinvalidinvalidinvalidinvalidinvalidinvalidinvalidinv';
  const okPass = bcrypt.compareSync(String(password), hash);
  const okUser = admin && String(username).trim().toLowerCase() === admin.username.toLowerCase();
  if (!okPass || !okUser) return res.status(401).json({ error: 'Incorrect username or password.' });
  issueSession(req, res, admin);
  res.json({ ok: true, username: admin.username });
});

app.post('/api/logout', csrf, (_req, res) => {
  res.clearCookie(COOKIE, { path: '/' });
  res.json({ ok: true });
});

app.get('/api/me', auth, (req, res) => res.json({ username: req.admin.username }));

app.post('/api/password', auth, csrf, (req, res) => {
  const { current = '', next = '' } = req.body ?? {};
  const admin = req.admin;
  if (!bcrypt.compareSync(String(current), admin.passwordHash)) {
    return res.status(400).json({ error: 'Your current password is not correct.' });
  }
  if (String(next).length < 10) return res.status(400).json({ error: 'New password must be at least 10 characters.' });
  const updated = { ...admin, passwordHash: bcrypt.hashSync(String(next), 10), tokenVersion: admin.tokenVersion + 1 };
  writeJson(ADMIN_FILE, updated);
  issueSession(req, res, updated); // keep this browser signed in; all other sessions are signed out
  res.json({ ok: true });
});

/* ------------------------------- admin: content ---------------------------- */

app.put('/api/content/:section', auth, csrf, (req, res) => {
  const { section } = req.params;
  if (!SECTIONS.includes(section)) return res.status(404).json({ error: 'Unknown section' });
  const saved = sanitize(req.body?.value, defaults[section]);
  const stored = readJson(CONTENT_FILE, {});
  stored[section] = saved;
  writeJson(CONTENT_FILE, stored);
  res.json({ value: saved });
});

app.get('/api/backup', auth, (_req, res) => {
  res.set('Content-Disposition', 'attachment; filename="dcn-website-backup.json"');
  res.json({ exportedAt: new Date().toISOString(), content: loadContent() });
});

app.post('/api/restore', auth, csrf, (req, res) => {
  const incoming = req.body?.content;
  if (!isObj(incoming)) return res.status(400).json({ error: 'This does not look like a backup file.' });
  const out = {};
  for (const k of SECTIONS) {
    if (incoming[k] !== undefined) out[k] = sanitize(incoming[k], defaults[k]);
  }
  if (!Object.keys(out).length) return res.status(400).json({ error: 'The backup file has no content.' });
  writeJson(CONTENT_FILE, { ...readJson(CONTENT_FILE, {}), ...out });
  res.json({ content: loadContent() });
});

/* ------------------------------- admin: uploads ---------------------------- */

const EXT = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/gif': '.gif' };
const upload = multer({
  storage: multer.diskStorage({
    destination: UPLOAD_DIR,
    filename: (_req, file, cb) => cb(null, `${Date.now()}-${crypto.randomBytes(4).toString('hex')}${EXT[file.mimetype]}`),
  }),
  limits: { fileSize: 6 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) =>
    EXT[file.mimetype] ? cb(null, true) : cb(bad('Only JPG, PNG, WebP or GIF images are allowed.')),
});

app.post('/api/upload', auth, csrf, (req, res, next) => {
  upload.single('file')(req, res, (err) => {
    if (err) return next(err);
    if (!req.file) return res.status(400).json({ error: 'No image was received.' });
    res.status(201).json({ url: `/uploads/${req.file.filename}` });
  });
});

/* ------------------------------ admin: messages ---------------------------- */

app.get('/api/messages', auth, (_req, res) => res.json(readJson(MESSAGES_FILE, [])));

app.patch('/api/messages/:id', auth, csrf, (req, res) => {
  const list = readJson(MESSAGES_FILE, []);
  const m = list.find((x) => x.id === req.params.id);
  if (!m) return res.status(404).json({ error: 'Message not found' });
  m.read = Boolean(req.body?.read);
  writeJson(MESSAGES_FILE, list);
  res.json(m);
});

app.delete('/api/messages/:id', auth, csrf, (req, res) => {
  const list = readJson(MESSAGES_FILE, []);
  writeJson(MESSAGES_FILE, list.filter((x) => x.id !== req.params.id));
  res.json({ ok: true });
});

app.use('/api', (_req, res) => res.status(404).json({ error: 'Not found' }));

/* ---------------------------- website (production) ------------------------- */

if (fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
  app.use(
    express.static(DIST_DIR, {
      index: false,
      setHeaders: (res, file) => {
        if (file.includes(`${path.sep}assets${path.sep}`)) res.set('Cache-Control', 'public, max-age=31536000, immutable');
      },
    }),
  );
  app.use((req, res, next) => {
    if (req.method !== 'GET') return next();
    res.set('Cache-Control', 'no-cache');
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

/* ---------------------------------- errors -------------------------------- */

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  if (err instanceof BadInput) return res.status(400).json({ error: err.message });
  if (err?.code === 'LIMIT_FILE_SIZE') return res.status(400).json({ error: 'That image is too large (maximum 6 MB).' });
  if (err?.type === 'entity.too.large') return res.status(413).json({ error: 'That is too much data to save at once.' });
  if (err instanceof SyntaxError) return res.status(400).json({ error: 'Invalid request.' });
  console.error(err);
  res.status(500).json({ error: 'Something went wrong on the server.' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}  (data: ${DATA_DIR})`);
});
