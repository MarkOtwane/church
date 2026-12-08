import { Link } from 'react-router-dom';
import { ArrowRight, Play, CalendarDays, Clock, ArrowUpRight } from 'lucide-react';
import type { ChurchEvent, Ministry, Sermon } from '../data/site';
import { ImageSlot, formatDate, ministryIcons } from './ui';

export function MinistryCard({ m, index }: { m: Ministry; index: number }) {
  const Icon = ministryIcons[m.icon];
  return (
    <Link
      to={`/ministries#${m.slug}`}
      className="group relative block overflow-hidden rounded-2xl bg-navy-900 shadow-soft"
    >
      <ImageSlot
        src={m.image}
        alt={m.name}
        variant={index}
        className="aspect-[4/5] transition duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <span className="mb-4 grid h-11 w-11 place-items-center rounded-full bg-gold-500 text-navy-950">
          <Icon size={20} />
        </span>
        <h3 className="text-2xl text-white">{m.name}</h3>
        <p className="mt-2 max-h-0 overflow-hidden text-sm text-white/75 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100 group-focus-visible:max-h-24 group-focus-visible:opacity-100">
          {m.blurb}
        </p>
      </div>
    </Link>
  );
}

export function SermonCard({ s, index }: { s: Sermon; index: number }) {
  const d = formatDate(s.date);
  const href = s.watchUrl ?? (s.youtubeId ? `https://www.youtube.com/watch?v=${s.youtubeId}` : '#');
  return (
    <article className="group overflow-hidden rounded-2xl bg-white shadow-soft transition duration-300 hover:-translate-y-1">
      <a href={href} aria-label={`Watch ${s.title}`} className="relative block">
        <ImageSlot
          src={s.youtubeId ? `https://i.ytimg.com/vi/${s.youtubeId}/hqdefault.jpg` : undefined}
          alt={s.title}
          variant={index + 1}
          className="aspect-video"
        />
        <span className="absolute inset-0 grid place-items-center bg-navy-950/20 transition group-hover:bg-navy-950/40">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-gold-500 text-navy-950 shadow-glow transition group-hover:scale-110">
            <Play size={20} fill="currentColor" />
          </span>
        </span>
      </a>
      <div className="p-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600">{s.series}</p>
        <h3 className="mt-2 text-2xl text-navy-900">{s.title}</h3>
        <p className="mt-3 text-sm text-navy-900/65">
          {s.speaker} · {d?.long}
        </p>
        <a
          href={href}
          className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-navy-900 transition hover:text-gold-600"
        >
          Watch or listen <ArrowUpRight size={16} />
        </a>
      </div>
    </article>
  );
}

export function EventRow({ e }: { e: ChurchEvent }) {
  const d = formatDate(e.date);
  return (
    <article className="group grid items-center gap-6 rounded-2xl border border-navy-900/10 bg-white p-5 transition hover:border-gold-500/60 hover:shadow-soft sm:grid-cols-[88px_1fr_auto] sm:p-6">
      <div className="grid h-20 w-20 place-items-center rounded-xl bg-navy-900 text-center text-white">
        {d ? (
          <div>
            <p className="font-display text-3xl leading-none text-gold-300">{d.day}</p>
            <p className="mt-1 text-[11px] font-bold uppercase tracking-widest">{d.month}</p>
          </div>
        ) : (
          <CalendarDays className="text-gold-300" size={28} />
        )}
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600">{e.category}</p>
        <h3 className="mt-1 text-2xl">{e.title}</h3>
        <p className="mt-2 text-sm text-navy-900/65">{e.description}</p>
        <p className="mt-3 flex items-center gap-2 text-xs font-semibold text-navy-900/60">
          <Clock size={14} /> {d ? d.long : 'Date to be announced'} · {e.time}
        </p>
      </div>
      <Link to="/contact" className="btn btn-outline-navy justify-self-start">
        Enquire <ArrowRight size={16} />
      </Link>
    </article>
  );
}
