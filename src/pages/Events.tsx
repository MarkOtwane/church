import { events } from '../data/site';
import { PageHero, Reveal, useDocumentTitle } from '../components/ui';
import { EventRow } from '../components/Cards';

export default function Events() {
  useDocumentTitle('Events');
  return (
    <>
      <PageHero
        eyebrow="Events"
        title="Come and be part of what God is doing"
        text="Conferences, prayer meetings, youth gatherings, special services and community outreach."
      />
      <section className="py-20 sm:py-28">
        <div className="container-x space-y-5">
          {events.map((e, i) => (
            <Reveal key={e.id} delay={i * 60}>
              <EventRow e={e} />
            </Reveal>
          ))}
          <p className="pt-6 text-center text-sm text-navy-900/55">
            Dates and times are placeholders and will be updated as events are confirmed.
          </p>
        </div>
      </section>
    </>
  );
}
