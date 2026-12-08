import { useMemo, useState } from 'react';
import { Play, Search } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { ImageSlot, PageHero, formatDate, useDocumentTitle } from '../components/ui';
import { SermonCard } from '../components/Cards';

export default function Sermons() {
  useDocumentTitle('Sermons');
  const { sermons: raw } = useContent();
  const sermons = useMemo(() => [...raw].sort((a, b) => b.date.localeCompare(a.date)), [raw]);
  const [query, setQuery] = useState('');
  const [series, setSeries] = useState('All');
  const [playing, setPlaying] = useState(false);

  const featured = sermons[0];
  const allSeries = ['All', ...Array.from(new Set(sermons.map((s) => s.series).filter(Boolean)))];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sermons.filter(
      (s) =>
        (series === 'All' || s.series === series) &&
        (!q || `${s.title} ${s.speaker} ${s.series}`.toLowerCase().includes(q)),
    );
  }, [sermons, query, series]);

  const fd = featured ? formatDate(featured.date) : null;
  const featuredThumb = featured
    ? featured.image || (featured.youtubeId ? `https://i.ytimg.com/vi/${featured.youtubeId}/maxresdefault.jpg` : undefined)
    : undefined;

  return (
    <>
      <PageHero
        eyebrow="Sermons"
        title="Messages that build faith"
        text="Watch or listen to recent teachings from Deliverance Church Ndagani."
      />

      {featured && (
        <section className="py-20">
          <div className="container-x">
            <div className="grid overflow-hidden rounded-[2rem] bg-navy-900 text-white shadow-soft lg:grid-cols-[1.4fr_1fr]">
              <div className="relative aspect-video lg:aspect-auto">
                {playing && featured.youtubeId ? (
                  <iframe
                    className="absolute inset-0 h-full w-full"
                    src={`https://www.youtube.com/embed/${featured.youtubeId}?autoplay=1`}
                    title={featured.title}
                    allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <>
                    <ImageSlot src={featuredThumb} alt={featured.title} variant={1} className="absolute inset-0" />
                    <button
                      type="button"
                      aria-label={`Play ${featured.title}`}
                      onClick={() => {
                        if (featured.youtubeId) setPlaying(true);
                        else if (featured.watchUrl) window.open(featured.watchUrl, '_blank', 'noopener');
                      }}
                      className="absolute inset-0 grid place-items-center bg-navy-950/25 transition hover:bg-navy-950/40"
                    >
                      <span className="grid h-20 w-20 place-items-center rounded-full bg-gold-500 text-navy-950 shadow-glow">
                        <Play size={28} fill="currentColor" />
                      </span>
                    </button>
                  </>
                )}
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-12">
                <span className="eyebrow eyebrow-light">Featured Sermon</span>
                <h2 className="mt-4 text-4xl sm:text-5xl">{featured.title}</h2>
                <p className="mt-4 text-white/70">
                  {featured.speaker}
                  {fd ? ` · ${fd.long}` : ''}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="pb-28 pt-4">
        <div className="container-x">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by series">
              {allSeries.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSeries(s)}
                  aria-pressed={series === s}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                    series === s ? 'border-navy-900 bg-navy-900 text-white' : 'border-navy-900/20 hover:border-gold-500'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <label className="relative block md:w-80">
              <span className="sr-only">Search sermons</span>
              <Search size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-navy-900/50" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title or preacher"
                className="w-full rounded-full border border-navy-900/20 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-gold-500"
              />
            </label>
          </div>

          {filtered.length ? (
            <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((s, i) => (
                <SermonCard key={s.id} s={s} index={i} />
              ))}
            </div>
          ) : (
            <p className="mt-16 text-center text-navy-900/60">No sermons match your search.</p>
          )}
        </div>
      </section>
    </>
  );
}
