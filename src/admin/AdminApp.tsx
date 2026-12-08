import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Link,
  NavLink,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useOutletContext,
  useParams,
} from 'react-router-dom';
import {
  Download,
  ExternalLink,
  KeyRound,
  LayoutDashboard,
  Loader2,
  LogOut,
  Mail,
  MailOpen,
  Menu,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { api, ApiError, type Message } from './api';
import { inputClass } from './fields';
import { GROUPS, SECTIONS } from './schema';
import SectionEditor from './SectionEditor';

type ShellCtx = { username: string; unread: number; refreshUnread: () => void };

function useNoIndex(title: string) {
  useEffect(() => {
    document.title = `${title} | Admin`;
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex,nofollow';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, [title]);
}

/* ---------------------------------- login --------------------------------- */

function Login() {
  useNoIndex('Sign in');
  const nav = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.me().then(() => nav('/admin', { replace: true })).catch(() => undefined);
  }, [nav]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await api.login(username, password);
      nav('/admin', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not sign in');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-navy-950 px-5">
      <form onSubmit={submit} className="w-full max-w-md rounded-3xl bg-white p-8 shadow-soft sm:p-10">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-gold-500">
          <svg viewBox="0 0 64 64" className="h-6 w-6" aria-hidden="true">
            <path d="M29 10h6v14h13v6H35v24h-6V30H16v-6h13z" fill="#060e22" />
          </svg>
        </span>
        <h1 className="mt-5 text-4xl">Admin sign in</h1>
        <p className="mt-2 text-sm text-navy-900/60">Deliverance Church Ndagani website</p>
        <label className="mt-7 block text-sm font-semibold">
          Username
          <input
            className={`${inputClass} mt-1.5`}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            autoFocus
            required
          />
        </label>
        <label className="mt-4 block text-sm font-semibold">
          Password
          <input
            className={`${inputClass} mt-1.5`}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
        </label>
        {error && (
          <p role="alert" className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}
        <button type="submit" disabled={busy} className="btn btn-gold mt-7 w-full disabled:opacity-60">
          {busy && <Loader2 size={16} className="animate-spin" />} Sign in
        </button>
        <Link to="/" className="mt-5 block text-center text-sm text-navy-900/55 hover:text-gold-600">
          ← Back to website
        </Link>
      </form>
    </div>
  );
}

/* ---------------------------------- shell --------------------------------- */

function Shell() {
  const nav = useNavigate();
  const { pathname } = useLocation();
  const content = useContent();
  const [username, setUsername] = useState<string | null>(null);
  const [unread, setUnread] = useState(0);
  const [menu, setMenu] = useState(false);
  const [fatal, setFatal] = useState('');

  const refreshUnread = () => {
    api.messages().then((m) => setUnread(m.filter((x) => !x.read).length)).catch(() => undefined);
  };

  useEffect(() => {
    api
      .me()
      .then((u) => {
        setUsername(u.username);
        void content.refresh(); // always edit the live copy, never a stale one
        refreshUnread();
      })
      .catch((e: unknown) => {
        if (e instanceof ApiError && e.status === 401) nav('/admin/login', { replace: true });
        else setFatal(e instanceof Error ? e.message : 'Could not reach the server');
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => setMenu(false), [pathname]);

  async function logout() {
    await api.logout().catch(() => undefined);
    nav('/admin/login', { replace: true });
  }

  if (fatal) {
    return (
      <div className="grid min-h-screen place-items-center px-6 text-center">
        <div>
          <h1 className="text-4xl">Cannot reach the server</h1>
          <p className="mt-3 text-navy-900/65">{fatal}</p>
          <button className="btn btn-navy mt-6" onClick={() => location.reload()}>
            Try again
          </button>
        </div>
      </div>
    );
  }

  if (!username || !content.loaded || !content.online) {
    return (
      <div className="grid min-h-screen place-items-center text-navy-900/60">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  const link = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
      isActive ? 'bg-gold-500 text-navy-950' : 'text-white/75 hover:bg-white/10 hover:text-white'
    }`;

  return (
    <div className="min-h-screen bg-ivory-100 lg:flex">
      {/* top bar (mobile) */}
      <div className="sticky top-0 z-40 flex items-center justify-between bg-navy-950 px-4 py-3 text-white lg:hidden">
        <span className="font-display text-xl font-bold">Church Admin</span>
        <button aria-label={menu ? 'Close menu' : 'Open menu'} onClick={() => setMenu((m) => !m)} className="grid h-10 w-10 place-items-center rounded-lg border border-white/20">
          {menu ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <aside
        className={`${menu ? 'block' : 'hidden'} fixed inset-x-0 bottom-0 top-[57px] z-30 overflow-y-auto bg-navy-950 p-4 lg:sticky lg:top-0 lg:block lg:h-screen lg:w-72 lg:shrink-0 lg:inset-auto`}
      >
        <div className="mb-6 hidden px-2 lg:block">
          <p className="font-display text-2xl font-bold text-white">Church Admin</p>
          <p className="text-xs text-white/50">Signed in as {username}</p>
        </div>
        <nav aria-label="Admin" className="space-y-1">
          <NavLink to="/admin" end className={link}>
            <LayoutDashboard size={17} /> Dashboard
          </NavLink>
          <NavLink to="/admin/messages" className={link}>
            <Mail size={17} /> Messages
            {unread > 0 && <span className="ml-auto rounded-full bg-red-500 px-2 py-0.5 text-[11px] font-bold text-white">{unread}</span>}
          </NavLink>
          {GROUPS.map((g) => (
            <div key={g} className="pt-5">
              <p className="px-3 pb-1 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-400">{g}</p>
              {SECTIONS.filter((s) => s.group === g).map((s) => (
                <NavLink key={s.id} to={`/admin/edit/${s.id}`} className={link}>
                  <s.icon size={17} /> {s.label}
                </NavLink>
              ))}
            </div>
          ))}
          <div className="space-y-1 pt-5">
            <NavLink to="/admin/account" className={link}>
              <KeyRound size={17} /> Account & Backup
            </NavLink>
            <Link to="/" target="_blank" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-white/75 hover:bg-white/10 hover:text-white">
              <ExternalLink size={17} /> View website
            </Link>
            <button onClick={logout} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-white/75 hover:bg-white/10 hover:text-white">
              <LogOut size={17} /> Sign out
            </button>
          </div>
        </nav>
      </aside>

      <main className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:py-10">
        <div className="mx-auto max-w-4xl">
          <Outlet context={{ username, unread, refreshUnread } satisfies ShellCtx} />
        </div>
      </main>
    </div>
  );
}

/* -------------------------------- dashboard ------------------------------- */

function Dashboard() {
  useNoIndex('Dashboard');
  const c = useContent();
  const { username, unread } = useOutletContext<ShellCtx>();
  const stats = [
    { label: 'Ministries', n: c.ministries.length, to: '/admin/edit/ministries' },
    { label: 'Sermons', n: c.sermons.length, to: '/admin/edit/sermons' },
    { label: 'Events', n: c.events.length, to: '/admin/edit/events' },
    { label: 'New messages', n: unread, to: '/admin/messages' },
  ];
  return (
    <div>
      <h1 className="text-4xl sm:text-5xl">Welcome, {username}</h1>
      <p className="mt-3 max-w-2xl text-navy-900/65">
        Everything on the website can be edited from here. Pick a section on the left, make your changes and press
        <strong> Save changes</strong> — the public website updates straight away.
      </p>
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} to={s.to} className="rounded-2xl bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:ring-1 hover:ring-gold-500">
            <p className="font-display text-5xl text-navy-900">{s.n}</p>
            <p className="mt-1 text-sm font-semibold text-navy-900/60">{s.label}</p>
          </Link>
        ))}
      </div>
      <h2 className="mt-12 text-3xl">Quick actions</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {SECTIONS.map((s) => (
          <Link key={s.id} to={`/admin/edit/${s.id}`} className="flex gap-4 rounded-2xl bg-white p-5 shadow-soft transition hover:ring-1 hover:ring-gold-500">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy-900 text-gold-300">
              <s.icon size={19} />
            </span>
            <span>
              <span className="block font-bold">{s.label}</span>
              <span className="mt-0.5 block text-xs leading-relaxed text-navy-900/60">{s.description}</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function EditPage() {
  const { id } = useParams();
  const cfg = SECTIONS.find((s) => s.id === id);
  useNoIndex(cfg?.title ?? 'Edit');
  if (!cfg) return <Navigate to="/admin" replace />;
  return <SectionEditor key={cfg.id} cfg={cfg} />;
}

/* -------------------------------- messages -------------------------------- */

function Messages() {
  useNoIndex('Messages');
  const { refreshUnread } = useOutletContext<ShellCtx>();
  const [list, setList] = useState<Message[] | null>(null);
  const [error, setError] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    api.messages().then(setList).catch((e: Error) => setError(e.message));
  }, []);

  async function toggle(m: Message, read: boolean) {
    const updated = await api.markMessage(m.id, read);
    setList((l) => l?.map((x) => (x.id === m.id ? updated : x)) ?? null);
    refreshUnread();
  }

  async function open(m: Message) {
    setOpenId(openId === m.id ? null : m.id);
    if (!m.read) await toggle(m, true);
  }

  async function remove(m: Message) {
    if (!window.confirm(`Delete the message from ${m.name}?`)) return;
    await api.deleteMessage(m.id);
    setList((l) => l?.filter((x) => x.id !== m.id) ?? null);
    refreshUnread();
  }

  return (
    <div>
      <h1 className="text-4xl">Messages</h1>
      <p className="mt-2 text-sm text-navy-900/65">Messages sent through the Contact page, including visit plans and prayer requests.</p>
      {error && <p className="mt-6 text-red-600">{error}</p>}
      {!list && !error && <Loader2 className="mt-8 animate-spin" />}
      {list && list.length === 0 && (
        <p className="mt-8 rounded-2xl border border-dashed border-navy-900/25 p-10 text-center text-sm text-navy-900/60">No messages yet.</p>
      )}
      <ul className="mt-8 space-y-3">
        {list?.map((m) => (
          <li key={m.id} className="rounded-2xl bg-white shadow-soft">
            <div className="flex items-center gap-3 p-4">
              <button onClick={() => open(m)} aria-expanded={openId === m.id} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${m.read ? 'bg-navy-900/15' : 'bg-red-500'}`} aria-label={m.read ? 'Read' : 'Unread'} />
                <span className="min-w-0">
                  <span className={`block truncate ${m.read ? 'font-medium' : 'font-bold'}`}>
                    {m.name} <span className="font-normal text-navy-900/50">· {m.topic || 'Message'}</span>
                  </span>
                  <span className="block truncate text-xs text-navy-900/55">{m.message}</span>
                </span>
                <span className="ml-auto shrink-0 text-xs text-navy-900/50">{new Date(m.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span>
              </button>
              <button title={m.read ? 'Mark as unread' : 'Mark as read'} aria-label={m.read ? 'Mark as unread' : 'Mark as read'} onClick={() => toggle(m, !m.read)} className="grid h-9 w-9 place-items-center rounded-lg text-navy-900/55 hover:bg-ivory-100">
                {m.read ? <MailOpen size={16} /> : <Mail size={16} />}
              </button>
              <button title="Delete" aria-label="Delete message" onClick={() => remove(m)} className="grid h-9 w-9 place-items-center rounded-lg text-navy-900/55 hover:bg-red-50 hover:text-red-600">
                <Trash2 size={16} />
              </button>
            </div>
            {openId === m.id && (
              <div className="border-t border-navy-900/10 p-5 text-sm">
                <p className="whitespace-pre-wrap leading-relaxed">{m.message}</p>
                <p className="mt-4 text-navy-900/60">
                  {m.name} · <a className="text-gold-600 underline" href={`mailto:${m.email}`}>{m.email}</a>
                  {m.phone && <> · {m.phone}</>} · {new Date(m.createdAt).toLocaleString('en-GB')}
                </p>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* --------------------------------- account -------------------------------- */

function Account() {
  useNoIndex('Account');
  const content = useContent();
  const fileRef = useRef<HTMLInputElement>(null);
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [pwMsg, setPwMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [bkMsg, setBkMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function changePw(e: FormEvent) {
    e.preventDefault();
    if (next !== confirm) return setPwMsg({ ok: false, text: 'The new passwords do not match.' });
    try {
      await api.changePassword(current, next);
      setCurrent('');
      setNext('');
      setConfirm('');
      setPwMsg({ ok: true, text: 'Password changed. Other devices have been signed out.' });
    } catch (err) {
      setPwMsg({ ok: false, text: err instanceof Error ? err.message : 'Could not change password' });
    }
  }

  async function download() {
    try {
      const data = await api.backup();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `church-website-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
      setBkMsg({ ok: true, text: 'Backup downloaded. Keep it somewhere safe.' });
    } catch (err) {
      setBkMsg({ ok: false, text: err instanceof Error ? err.message : 'Backup failed' });
    }
  }

  async function restore(file: File) {
    if (!window.confirm('Restore this backup? It will replace the current website text and links with the backup.')) return;
    try {
      const parsed = JSON.parse(await file.text()) as { content?: unknown };
      const res = await api.restore(parsed.content ?? parsed);
      content.replaceAll(res.content);
      setBkMsg({ ok: true, text: 'Backup restored.' });
    } catch (err) {
      setBkMsg({ ok: false, text: err instanceof Error ? err.message : 'That file could not be restored.' });
    }
  }

  const Msg = ({ m }: { m: { ok: boolean; text: string } | null }) =>
    m ? <p role="status" className={`mt-4 text-sm font-semibold ${m.ok ? 'text-green-700' : 'text-red-600'}`}>{m.text}</p> : null;

  return (
    <div>
      <h1 className="text-4xl">Account & Backup</h1>
      <form onSubmit={changePw} className="mt-8 max-w-md rounded-2xl bg-white p-6 shadow-soft">
        <h2 className="text-2xl">Change password</h2>
        <label className="mt-5 block text-sm font-semibold">
          Current password
          <input type="password" autoComplete="current-password" required value={current} onChange={(e) => setCurrent(e.target.value)} className={`${inputClass} mt-1.5`} />
        </label>
        <label className="mt-4 block text-sm font-semibold">
          New password (at least 10 characters)
          <input type="password" autoComplete="new-password" required minLength={10} value={next} onChange={(e) => setNext(e.target.value)} className={`${inputClass} mt-1.5`} />
        </label>
        <label className="mt-4 block text-sm font-semibold">
          Repeat new password
          <input type="password" autoComplete="new-password" required minLength={10} value={confirm} onChange={(e) => setConfirm(e.target.value)} className={`${inputClass} mt-1.5`} />
        </label>
        <button className="btn btn-navy mt-6">Update password</button>
        <Msg m={pwMsg} />
      </form>

      <div className="mt-8 max-w-xl rounded-2xl bg-white p-6 shadow-soft">
        <h2 className="text-2xl">Backup & restore</h2>
        <p className="mt-2 text-sm text-navy-900/65">
          Download a copy of all website text and settings. Photos you uploaded are stored on the server and are not part of
          this file. Make a backup before big changes.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button onClick={download} className="btn btn-navy">
            <Download size={16} /> Download backup
          </button>
          <button onClick={() => fileRef.current?.click()} className="btn btn-outline-navy">
            <Upload size={16} /> Restore from file
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0];
              e.target.value = '';
              if (f) void restore(f);
            }}
          />
        </div>
        <Msg m={bkMsg} />
      </div>
    </div>
  );
}

/* ---------------------------------- routes -------------------------------- */

export default function AdminApp() {
  return (
    <Routes>
      <Route path="login" element={<Login />} />
      <Route element={<Shell />}>
        <Route index element={<Dashboard />} />
        <Route path="edit/:id" element={<EditPage />} />
        <Route path="messages" element={<Messages />} />
        <Route path="account" element={<Account />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>
    </Routes>
  );
}
