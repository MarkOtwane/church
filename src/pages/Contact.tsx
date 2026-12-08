import { useState, type FormEvent } from 'react';
import { MapPin, Phone, Mail, MessageCircle, Send } from 'lucide-react';
import { Facebook, Instagram, Youtube } from '../components/SocialIcons';
import { useContent } from '../context/ContentContext';
import { PageHero, Reveal, useDocumentTitle } from '../components/ui';

export default function Contact() {
  useDocumentTitle('Contact Us');
  const { church, services } = useContent();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setSending(true);
    setError('');
    try {
      const r = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const j = (await r.json().catch(() => ({}))) as { error?: string };
      if (!r.ok) throw new Error(j.error || 'Could not send your message.');
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send your message. Please contact us by phone instead.');
    } finally {
      setSending(false);
    }
  }

  const field =
    'w-full rounded-xl border border-navy-900/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-gold-500';

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="We would love to hear from you"
        text="Plan a visit, ask a question or request prayer."
      />

      <section id="visit" className="scroll-mt-24 py-20 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <h2 className="text-4xl sm:text-5xl">Plan your visit</h2>
            <p className="mt-4 text-navy-900/70">
              First time with us? Send a message and we will welcome you personally.
            </p>
            <ul className="mt-8 space-y-5">
              <li className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy-900 text-gold-300">
                  <MapPin size={18} />
                </span>
                <div>
                  <p className="font-bold">Location</p>
                  <p className="text-sm text-navy-900/70">{church.address}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy-900 text-gold-300">
                  <Phone size={18} />
                </span>
                <div>
                  <p className="font-bold">Phone</p>
                  <p className="text-sm text-navy-900/70">{church.phone}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy-900 text-gold-300">
                  <Mail size={18} />
                </span>
                <div>
                  <p className="font-bold">Email</p>
                  <p className="text-sm text-navy-900/70">{church.email}</p>
                </div>
              </li>
            </ul>

            <div className="mt-10 rounded-2xl bg-navy-900 p-7 text-white">
              <h3 className="text-2xl">Service times</h3>
              <ul className="mt-4 space-y-2 text-sm text-white/75">
                {services.map((s) => (
                  <li key={s.name} className="flex justify-between gap-4">
                    <span>{s.name}</span>
                    <span className="text-gold-300">
                      {s.day} · {s.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex gap-3">
              {[
                { icon: Facebook, href: church.social.facebook, label: 'Facebook' },
                { icon: Youtube, href: church.social.youtube, label: 'YouTube' },
                { icon: Instagram, href: church.social.instagram, label: 'Instagram' },
                { icon: MessageCircle, href: church.social.whatsapp, label: 'WhatsApp' },
              ].filter((s) => s.href).map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-navy-900/20 transition hover:border-gold-500 hover:text-gold-600"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form
              onSubmit={onSubmit}
              className="rounded-[2rem] bg-ivory-100 p-7 shadow-soft sm:p-10"
              aria-live="polite"
            >
              {sent ? (
                <div className="py-16 text-center">
                  <h3 className="text-4xl">Thank you!</h3>
                  <p className="mt-3 text-navy-900/70">
                    Your message has been received. We will be in touch soon.
                  </p>
                </div>
              ) : (
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block text-sm font-semibold">
                    Full name
                    <input required name="name" autoComplete="name" className={`${field} mt-2`} />
                  </label>
                  <label className="block text-sm font-semibold">
                    Phone
                    <input name="phone" type="tel" autoComplete="tel" className={`${field} mt-2`} />
                  </label>
                  <label className="block text-sm font-semibold sm:col-span-2">
                    Email
                    <input
                      required
                      name="email"
                      type="email"
                      autoComplete="email"
                      className={`${field} mt-2`}
                    />
                  </label>
                  <label className="block text-sm font-semibold sm:col-span-2">
                    I would like to…
                    <select name="topic" className={`${field} mt-2`}>
                      <option>Plan a visit</option>
                      <option>Ask a question</option>
                      <option>Request prayer</option>
                      <option>Join a ministry</option>
                    </select>
                  </label>
                  <label className="block text-sm font-semibold sm:col-span-2">
                    Message
                    <textarea required name="message" rows={5} className={`${field} mt-2`} />
                  </label>
                  <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                  {error && (
                    <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 sm:col-span-2">
                      {error}
                    </p>
                  )}
                  <button type="submit" disabled={sending} className="btn btn-navy disabled:opacity-60 sm:col-span-2">
                    {sending ? 'Sending…' : 'Send message'} <Send size={16} />
                  </button>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-x">
          <div className="overflow-hidden rounded-[2rem] shadow-soft">
            {church.mapEmbedUrl ? (
              <iframe
                title="Map to Deliverance Church Ndagani"
                src={church.mapEmbedUrl}
                loading="lazy"
                className="h-[26rem] w-full border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="grid h-[22rem] place-items-center bg-navy-900 px-6 text-center text-white">
                <div>
                  <MapPin className="mx-auto text-gold-400" size={36} />
                  <p className="mt-4 font-display text-3xl">{church.location}</p>
                  <p className="mt-2 text-sm text-white/60">
                    Google Maps placeholder — add an embed URL in <code>src/data/site.ts</code>.
                  </p>
                  <a
                    className="btn btn-gold mt-6"
                    target="_blank"
                    rel="noreferrer"
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(church.location)}`}
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
