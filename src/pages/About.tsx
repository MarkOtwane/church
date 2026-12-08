import { BookOpen, Target, Eye } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { ImageSlot, PageHero, Reveal, SectionHeading, useDocumentTitle } from '../components/ui';

export default function About() {
  useDocumentTitle('About Us');
  const { church, about, images, values, leaders } = useContent();
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A family built on the Word, worship and prayer"
        text="Get to know who we are, what we believe and where we are going."
      />

      <section className="py-24 sm:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Who We Are" title={church.name} />
            <p className="mt-6 leading-relaxed text-navy-900/75">{about.who1}</p>
            {about.who2 && <p className="mt-4 leading-relaxed text-navy-900/75">{about.who2}</p>}
          </Reveal>
          <Reveal delay={120}>
            <ImageSlot
              src={images.about || undefined}
              alt="Congregation at worship"
              variant={2}
              label="Church photo"
              className="aspect-[4/3] rounded-[2rem] shadow-soft"
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory-100 py-24">
        <div className="container-x grid gap-6 lg:grid-cols-3">
          {[
            { icon: BookOpen, title: 'Our Story', text: about.story },
            { icon: Eye, title: 'Our Vision', text: about.vision },
            { icon: Target, title: 'Our Mission', text: about.mission },
          ].map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 100}>
              <div className="h-full rounded-2xl bg-white p-8 shadow-soft">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-navy-900 text-gold-300">
                  <Icon size={22} />
                </span>
                <h3 className="mt-6 text-3xl">{title}</h3>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-navy-900/70">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {values.length > 0 && (
        <section className="bg-navy-900 py-24 text-white">
          <div className="container-x">
            <Reveal>
              <SectionHeading light eyebrow="Core Values" title="What we hold dear" />
            </Reveal>
            <div className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
              {values.map((v, i) => (
                <div key={v.id} className="bg-navy-900 p-8 transition hover:bg-navy-800">
                  <p className="font-display text-5xl text-gold-500/60">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-3 text-2xl">{v.title}</h3>
                  <p className="mt-2 text-sm text-white/65">{v.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {leaders.length > 0 && (
        <section className="py-24 sm:py-28">
          <div className="container-x">
            <Reveal>
              <SectionHeading eyebrow="Our Leadership" title="Shepherds who serve" />
            </Reveal>
            <div className="mt-14 grid gap-8 md:grid-cols-3">
              {leaders.map((l, i) => (
                <Reveal key={l.id} delay={(i % 3) * 100}>
                  <div className="overflow-hidden rounded-2xl bg-white shadow-soft">
                    <ImageSlot src={l.image || undefined} alt={l.name} variant={i} label="Photo" className="aspect-[4/5]" />
                    <div className="p-6">
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600">{l.role}</p>
                      <h3 className="mt-2 text-2xl">{l.name}</h3>
                      <p className="mt-2 text-sm text-navy-900/65">{l.bio}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
