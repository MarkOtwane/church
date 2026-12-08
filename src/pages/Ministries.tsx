import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { ImageSlot, PageHero, Reveal, ministryIcons, useDocumentTitle } from '../components/ui';

export default function Ministries() {
  useDocumentTitle('Ministries');
  const { ministries } = useContent();
  return (
    <>
      <PageHero
        eyebrow="Ministries"
        title="Many gifts, one body"
        text="Every person has a place. Discover the ministries where you can grow, belong and serve."
      />
      <section className="py-20 sm:py-28">
        <div className="container-x space-y-20 sm:space-y-28">
          {ministries.map((m, i) => {
            const Icon = ministryIcons[m.icon];
            const flip = i % 2 === 1;
            return (
              <Reveal key={m.id}>
                <article
                  id={m.id}
                  className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-16"
                >
                  <ImageSlot
                    src={m.image || undefined}
                    alt={m.name}
                    variant={i}
                    label="Ministry photo"
                    className={`aspect-[4/3] rounded-[2rem] shadow-soft ${flip ? 'lg:order-2' : ''}`}
                  />
                  <div>
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-navy-900 text-gold-300">
                      <Icon size={22} />
                    </span>
                    <h2 className="mt-5 text-4xl sm:text-5xl">{m.name}</h2>
                    <p className="mt-4 font-display text-2xl italic text-gold-600">{m.blurb}</p>
                    <p className="mt-4 leading-relaxed text-navy-900/70">{m.detail}</p>
                    <Link to="/contact" className="btn btn-navy mt-7">
                      Learn More <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
