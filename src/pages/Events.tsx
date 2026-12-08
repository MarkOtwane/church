import { useContent } from '../context/ContentContext';
import { PageHero, Reveal, sortEvents, useDocumentTitle } from '../components/ui';
import { EventRow } from '../components/Cards';

export default function Events() {
  useDocumentTitle('Events');
  const { events } = useContent();
  const list = sortEvents(events);
  return (
    <>
      <PageHero
        eyebrow="Events"
        title="Come and be part of what God is doing"
        text="Conferences, prayer meetings, youth gatherings, special services and community outreach."
      />
      <section className="py-20 sm:py-28">
        <div className="container-x space-y-5">
          {list.length === 0 && <p className="text-center text-navy-900/60">No events are listed right now. Please check back soon.</p>}
          {list.map((e, i) => (
            <Reveal key={e.id} delay={i * 60}>
              <EventRow e={e} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
