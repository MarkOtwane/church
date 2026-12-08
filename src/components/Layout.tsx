import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  MessageCircle,
  Menu,
  X,
  MapPin,
  Phone,
  Mail,
} from 'lucide-react';
import { navLinks } from '../data/site';
import { useContent } from '../context/ContentContext';
import { Facebook, Instagram, Youtube } from './SocialIcons';

function Logo({ light = true }: { light?: boolean }) {
  const { church } = useContent();
  const words = church.name.trim().split(/\s+/);
  const main = words.length > 1 ? words.slice(0, -1).join(' ') : church.name;
  const sub = words.length > 1 ? words[words.length - 1] : '';
  return (
    <Link to="/" className="flex items-center gap-3" aria-label={`${church.name} home`}>
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-500 shadow-glow">
        <svg viewBox="0 0 64 64" className="h-6 w-6" aria-hidden="true">
          <path d="M29 10h6v14h13v6H35v24h-6V30H16v-6h13z" fill="#060e22" />
        </svg>
      </span>
      <span className="leading-none">
        <span
          className={`block font-display text-xl font-bold ${light ? 'text-white' : 'text-navy-900'}`}
        >
          {main}
        </span>
        <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.35em] text-gold-400">
          {sub}
        </span>
      </span>
    </Link>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0 });
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${
        scrolled || open ? 'bg-navy-950/95 py-3 shadow-soft backdrop-blur' : 'bg-transparent py-5'
      }`}
    >
      <div className="container-x flex items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActive ? 'text-gold-300' : 'text-white/80 hover:text-white'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Link to="/contact#visit" className="btn btn-gold ml-3">
            Plan Your Visit
          </Link>
        </nav>
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-white lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="container-x mt-4 flex h-[calc(100vh-5.5rem)] flex-col gap-1 overflow-y-auto pb-10 lg:hidden"
        >
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `border-b border-white/10 py-4 font-display text-3xl ${
                  isActive ? 'text-gold-300' : 'text-white'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Link to="/contact#visit" className="btn btn-gold mt-6 w-full">
            Plan Your Visit
          </Link>
        </div>
      )}
    </header>
  );
}

function Footer() {
  const { church } = useContent();
  const socials = [
    { icon: Facebook, href: church.social.facebook, label: 'Facebook' },
    { icon: Youtube, href: church.social.youtube, label: 'YouTube' },
    { icon: Instagram, href: church.social.instagram, label: 'Instagram' },
    { icon: MessageCircle, href: church.social.whatsapp, label: 'WhatsApp' },
  ];
  return (
    <footer className="bg-navy-950 text-white/70">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-6 max-w-sm text-sm leading-relaxed">
            {church.description}
          </p>
          <div className="mt-6 flex gap-3">
            {socials.filter((s) => s.href).map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition hover:border-gold-400 hover:text-gold-300"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-sans text-xs font-bold uppercase tracking-[0.25em] text-gold-400">
            Explore
          </h3>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition hover:text-gold-300">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-sans text-xs font-bold uppercase tracking-[0.25em] text-gold-400">
            Find Us
          </h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin size={17} className="mt-0.5 shrink-0 text-gold-400" />
              {church.address}
            </li>
            <li className="flex gap-3">
              <Phone size={17} className="mt-0.5 shrink-0 text-gold-400" />
              {church.phone}
            </li>
            <li className="flex gap-3">
              <Mail size={17} className="mt-0.5 shrink-0 text-gold-400" />
              {church.email}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {church.name}. All rights reserved.</p>
          <Link to="/admin" className="text-white/40 transition hover:text-gold-300">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default function Layout() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded bg-gold-500 px-4 py-2 font-bold focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
