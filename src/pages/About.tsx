import { BookOpen, Target, Eye } from 'lucide-react';
import { images, leaders, values } from '../data/site';
import { ImageSlot, PageHero, Reveal, SectionHeading, useDocumentTitle } from '../components/ui';

export default function About() {
  useDocumentTitle('About Us');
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
            <SectionHeading eyebrow="Who We Are" title="Deliverance Church Ndagani" />
            <p className="mt-6 leading-relaxed text-navy-900/75">
              We are a Christ-centered congregation in Ndagani, Chuka, in Tharaka Nithi County. We
              gather to worship, learn God’s Word, pray and serve — and we invite everyone to
              experience the freedom found in Jesus.
            </p>
            <p className="mt-4 leading-relaxed text-navy-900/75">
              We are passionate about fellowship, evangelism and discipleship, and about seeing our
              community transformed by the gospel.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <ImageSlot
              src={images.about}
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
            {
              icon: BookOpen,
              title: 'Our Story',
              text: '[Add the story of how Deliverance Church Ndagani began — the founding, key milestones and what God has done through the years.]',
            },
            {
              icon: Eye,
              title: 'Our Vision',
              text: 'To see people delivered, discipled and sent out to transform their world for Christ. [Edit to match the church’s official vision statement.]',
            },
            {
              icon: Target,
              title: 'Our Mission',
              text: 'To worship God, teach His Word, and share His love with our community. [Edit to match the church’s official mission statement.]',
            },
          ].map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 100}>
              <div className="h-full rounded-2xl bg-white p-8 shadow-soft">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-navy-900 text-gold-300">
                  <Icon size={22} />
                </span>
                <h3 className="mt-6 text-3xl">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-900/70">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-navy-900 py-24 text-white">
        <div className="container-x">
          <Reveal>
            <SectionHeading light eyebrow="Core Values" title="What we hold dear" />
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <div key={v.title} className="bg-navy-900 p-8 transition hover:bg-navy-800">
                <p className="font-display text-5xl text-gold-500/60">0{i + 1}</p>
                <h3 className="mt-3 text-2xl">{v.title}</h3>
                <p className="mt-2 text-sm text-white/65">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Our Leadership"
              title="Shepherds who serve"
              text="Leadership names, biographies and photographs will be added here."
            />
          </Reveal>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {leaders.map((l, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="overflow-hidden rounded-2xl bg-white shadow-soft">
                  <ImageSlot alt={l.role} variant={i} label="Photo" className="aspect-[4/5]" />
                  <div className="p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
                      {l.role}
                    </p>
                    <h3 className="mt-2 text-2xl">{l.name}</h3>
                    <p className="mt-2 text-sm text-navy-900/65">{l.bio}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
