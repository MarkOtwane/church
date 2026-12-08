import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Clock, Quote, ChevronDown } from 'lucide-react';
import {
  church,
  events,
  images,
  ministries,
  services,
  sermons,
  verse,
} from '../data/site';
import { ImageSlot, Reveal, SectionHeading, useDocumentTitle } from '../components/ui';
import { EventRow, MinistryCard, SermonCard } from '../components/Cards';

export default function Home() {
  useDocumentTitle('');
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-navy-950">
        <ImageSlot
          src={images.hero}
          alt="Worship at Deliverance Church Ndagani"
          variant={0}
          zoom
          className="absolute inset-0"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/55 to-navy-950/20" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-950 to-transparent" />
        <div className="container-x relative pb-24 pt-36">
          <p className="eyebrow eyebrow-light animate-fade-up">{church.name}</p>
          <h1
            className="mt-6 max-w-4xl animate-fade-up text-[3.2rem] leading-[0.98] text-white sm:text-7xl lg:text-8xl"
            style={{ animationDelay: '120ms' }}
          >
            You are <em className="text-gold-400">welcome</em> here. Come as you are.
          </h1>
          <p
            className="mt-7 max-w-xl animate-fade-up text-lg leading-relaxed text-white/80"
            style={{ animationDelay: '260ms' }}
          >
            A family of believers in Ndagani, Chuka, worshipping Jesus, standing on the Word and
            discovering the freedom that Christ gives.
          </p>
          <div
            className="mt-10 flex animate-fade-up flex-col gap-4 sm:flex-row"
            style={{ animationDelay: '400ms' }}
          >
            <Link to="/contact#visit" className="btn btn-gold">
              Join Us for Worship <ArrowRight size={17} />
            </Link>
            <Link to="/about" className="btn btn-outline-light">
              Discover Our Church
            </Link>
          </div>
        </div>
        <a
          href="#welcome"
          aria-label="Scroll to welcome section"
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-white/60 transition hover:text-gold-300 sm:block"
        >
          <ChevronDown className="animate-bounce" />
        </a>
      </section>

      {/* WELCOME */}
      <section id="welcome" className="bg-ivory-50 py-24 sm:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <ImageSlot
              src={images.welcome}
              alt="Members of Deliverance Church Ndagani"
              variant={1}
              label="Church photo"
              className="aspect-[4/5] rounded-[2rem] shadow-soft"
            />
            <div className="absolute -bottom-6 -right-2 max-w-[15rem] rounded-2xl bg-gold-500 p-6 text-navy-950 shadow-soft sm:-right-8">
              <p className="font-display text-4xl leading-none">One Family</p>
              <p className="mt-2 text-sm font-semibold">United in Christ, serving Chuka.</p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <SectionHeading
              eyebrow="Welcome Home"
              title={
                <>
                  A church where lives are <em className="text-gold-600">set free</em>
                </>
              }
            />
            <p className="mt-6 leading-relaxed text-navy-900/75">
              Deliverance Church Ndagani is a Bible-believing, Spirit-led community. Whether you
              are exploring faith for the first time or looking for a church family, there is a
              place for you here.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-navy-900/10 bg-white p-6">
                <h3 className="text-2xl">Our Vision</h3>
                <p className="mt-2 text-sm text-navy-900/70">
                  To see people delivered, discipled and sent out to transform their world for
                  Christ.
                </p>
              </div>
              <div className="rounded-2xl border border-navy-900/10 bg-white p-6">
                <h3 className="text-2xl">Our Mission</h3>
                <p className="mt-2 text-sm text-navy-900/70">
                  To worship God, teach His Word, and share His love with our community.
                </p>
              </div>
            </div>
            <Link to="/about" className="btn btn-navy mt-9">
              Learn More <ArrowRight size={17} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="relative overflow-hidden bg-navy-900 py-24 text-white sm:py-28">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />
        <div className="container-x relative">
          <Reveal>
            <SectionHeading
              light
              eyebrow="Join Us"
              title="Gather with us this week"
              text="Service days and times will appear here. Please check back soon or contact us to confirm."
            />
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.name} delay={i * 100}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur transition hover:border-gold-400/60">
                  <Clock className="text-gold-400" />
                  <h3 className="mt-5 text-3xl">{s.name}</h3>
                  <p className="mt-3 text-sm text-white/65">{s.note}</p>
                  <p className="mt-6 font-display text-2xl text-gold-300">
                    {s.day} · {s.time}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="mt-10 flex items-center gap-2 text-sm text-white/70">
              <MapPin size={16} className="text-gold-400" /> {church.location}
            </p>
          </Reveal>
        </div>
      </section>

      {/* MINISTRIES */}
      <section className="bg-ivory-100 py-24 sm:py-32">
        <div className="container-x">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Our Ministries"
              title="Find your place to belong and serve"
            />
            <Link to="/ministries" className="btn btn-outline-navy self-start md:self-auto">
              All ministries <ArrowRight size={16} />
            </Link>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ministries.map((m, i) => (
              <Reveal key={m.slug} delay={(i % 4) * 80}>
                <MinistryCard m={m} index={i} />
              </Reveal>
            ))}
            <Reveal delay={240} className="hidden lg:block">
              <Link
                to="/contact"
                className="flex aspect-[4/5] h-full flex-col justify-end rounded-2xl border-2 border-dashed border-gold-500/60 p-6 transition hover:bg-gold-500/10"
              >
                <h3 className="text-3xl">Not sure where you fit?</h3>
                <p className="mt-2 text-sm text-navy-900/70">
                  Talk to us — we will help you find your place.
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-gold-600">
                  Get in touch <ArrowRight size={16} />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERMONS */}
      <section className="bg-ivory-50 py-24 sm:py-32">
        <div className="container-x">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Latest Sermons" title="Hear the Word, wherever you are" />
            <Link to="/sermons" className="btn btn-outline-navy self-start md:self-auto">
              Sermon library <ArrowRight size={16} />
            </Link>
          </Reveal>
          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {sermons.slice(0, 3).map((s, i) => (
              <Reveal key={s.id} delay={i * 100}>
                <SermonCard s={s} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SCRIPTURE */}
      <section className="relative overflow-hidden bg-navy-950 py-28 text-center text-white sm:py-36">
        <ImageSlot alt="" variant={3} className="absolute inset-0 opacity-40" />
        <div className="absolute inset-0 bg-navy-950/60" />
        <Reveal className="container-x relative">
          <Quote className="mx-auto text-gold-400" size={40} />
          <blockquote className="mx-auto mt-8 max-w-4xl font-display text-4xl italic leading-tight sm:text-6xl">
            “{verse.text}”
          </blockquote>
          <p className="mt-8 text-sm font-bold uppercase tracking-[0.3em] text-gold-300">
            {verse.ref}
          </p>
          <p className="mx-auto mt-8 max-w-xl text-white/70">
            Freedom is not a feeling — it is a Person. Whatever you are carrying today, Jesus
            invites you to lay it down.
          </p>
        </Reveal>
      </section>

      {/* EVENTS */}
      <section className="bg-ivory-100 py-24 sm:py-32">
        <div className="container-x">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Upcoming Events" title="What's happening at church" />
            <Link to="/events" className="btn btn-outline-navy self-start md:self-auto">
              All events <ArrowRight size={16} />
            </Link>
          </Reveal>
          <div className="mt-12 space-y-5">
            {events.slice(0, 4).map((e, i) => (
              <Reveal key={e.id} delay={i * 80}>
                <EventRow e={e} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ivory-50 py-24">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] bg-navy-900 px-8 py-16 text-center text-white sm:px-16 sm:py-20">
              <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-gold-500/15 blur-3xl" />
              <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl" />
              <div className="relative">
                <span className="eyebrow eyebrow-light">New Here?</span>
                <h2 className="mx-auto mt-5 max-w-3xl text-4xl sm:text-6xl">
                  There is a seat saved for you this Sunday
                </h2>
                <p className="mx-auto mt-5 max-w-xl text-white/75">
                  Let us know you are coming and we will make sure you are warmly welcomed.
                </p>
                <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
                  <Link to="/contact#visit" className="btn btn-gold">
                    Plan Your Visit
                  </Link>
                  <Link to="/ministries" className="btn btn-outline-light">
                    Get Involved
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
