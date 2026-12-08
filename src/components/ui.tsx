import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  Baby,
  Zap,
  Shield,
  Heart,
  Music,
  Flame,
  Globe,
  type LucideIcon,
} from 'lucide-react';
import type { ChurchEvent, IconName } from '../data/types';
import { useContent } from '../context/ContentContext';

export const ministryIcons: Record<IconName, LucideIcon> = {
  baby: Baby,
  zap: Zap,
  shield: Shield,
  heart: Heart,
  music: Music,
  flame: Flame,
  globe: Globe,
};

/** Fades content in as it scrolls into view. */
export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Shows a real photo when `src` is provided; otherwise a branded artwork panel
 * (navy + gold light rays) so the layout looks finished until photos are added.
 */
export function ImageSlot({
  src,
  alt,
  label,
  className = '',
  variant = 0,
  zoom = false,
}: {
  src?: string;
  alt: string;
  label?: string;
  className?: string;
  variant?: number;
  zoom?: boolean;
}) {
  if (src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-cover ${zoom ? 'animate-slow-zoom' : ''}`}
        />
      </div>
    );
  }
  const hues = [
    ['#0a1730', '#27457f'],
    ['#102246', '#a8832f'],
    ['#060e22', '#1a3263'],
    ['#1a3263', '#c9a24b'],
  ];
  const [a, b] = hues[variant % hues.length];
  const id = `g${variant}`;
  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}
    >
      <svg
        className={`absolute inset-0 h-full w-full ${zoom ? 'animate-slow-zoom' : ''}`}
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={id} cx="50%" cy="22%" r="70%">
            <stop offset="0%" stopColor="#e6cd8f" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#e6cd8f" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill={`url(#${id})`} />
        {Array.from({ length: 9 }).map((_, i) => (
          <polygon
            key={i}
            points={`200,-10 ${40 * i - 20},310 ${40 * i + 10},310`}
            fill="#e6cd8f"
            opacity="0.06"
          />
        ))}
        <g transform="translate(200 120)" fill="#c9a24b" opacity="0.5">
          <rect x="-4" y="-38" width="8" height="76" rx="1" />
          <rect x="-24" y="-18" width="48" height="8" rx="1" />
        </g>
      </svg>
      {label && (
        <span className="absolute bottom-3 left-4 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/50">
          {label}
        </span>
      )}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
  center = false,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <span className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>{eyebrow}</span>
      <h2
        className={`mt-4 text-4xl leading-[1.05] sm:text-5xl ${
          light ? 'text-white' : 'text-navy-900'
        }`}
      >
        {title}
      </h2>
      {text && (
        <p className={`mt-5 text-base leading-relaxed ${light ? 'text-white/70' : 'text-navy-900/70'}`}>
          {text}
        </p>
      )}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  const { images } = useContent();
  return (
    <section className="relative overflow-hidden bg-navy-950 pb-20 pt-36 sm:pt-44">
      <ImageSlot src={images.banner || undefined} alt="" className="absolute inset-0 opacity-60" variant={2} />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/50 to-navy-950/70" />
      <div className="container-x relative">
        <span className="eyebrow eyebrow-light">{eyebrow}</span>
        <h1 className="mt-4 max-w-3xl text-5xl text-white sm:text-6xl">{title}</h1>
        {text && <p className="mt-5 max-w-xl text-lg text-white/75">{text}</p>}
      </div>
    </section>
  );
}

/** Renders *word* as gold italic, so editors can style headlines without HTML. */
export function Emph({ text, className = '' }: { text: string; className?: string }) {
  const parts = text.split(/\*([^*]+)\*/g);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 ? (
          <em key={i} className={className}>
            {p}
          </em>
        ) : (
          p
        ),
      )}
    </>
  );
}

/** Dated events first (soonest first), then "to be announced" ones. */
export function sortEvents(list: ChurchEvent[]) {
  return [...list].sort((a, b) => {
    if (!a.date && !b.date) return 0;
    if (!a.date) return 1;
    if (!b.date) return -1;
    return a.date.localeCompare(b.date);
  });
}

export function formatDate(iso: string) {
  if (!iso) return null;
  const d = new Date(iso + 'T00:00:00');
  return {
    day: d.toLocaleDateString('en-GB', { day: '2-digit' }),
    month: d.toLocaleDateString('en-GB', { month: 'short' }),
    long: d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
  };
}

export function ButtonLink({
  to,
  children,
  className,
}: {
  to: string;
  children: ReactNode;
  className: string;
}) {
  return (
    <Link to={to} className={`btn ${className}`}>
      {children}
    </Link>
  );
}

export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} | Deliverance Church Ndagani` : 'Deliverance Church Ndagani';
  }, [title]);
}
