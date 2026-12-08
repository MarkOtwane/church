import { Landmark, Smartphone, HandHeart, ShieldCheck } from 'lucide-react';
import { giving, verse } from '../data/site';
import { PageHero, Reveal, SectionHeading, useDocumentTitle } from '../components/ui';

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 border-b border-navy-900/10 py-4 last:border-0 sm:flex-row sm:justify-between">
      <dt className="text-sm text-navy-900/60">{label}</dt>
      <dd className="font-semibold">{value}</dd>
    </div>
  );
}

export default function Give() {
  useDocumentTitle('Give');
  return (
    <>
      <PageHero
        eyebrow="Give"
        title="Give joyfully, give faithfully"
        text="Your generosity supports worship, ministry, outreach and the work of the gospel in our community."
      />

      <section className="py-24">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              center
              eyebrow="Ways to Give"
              title="Thank you for sowing into God’s work"
              text="Giving details below will be confirmed by church leadership before being published."
            />
          </Reveal>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            <Reveal>
              <div className="h-full rounded-2xl bg-white p-8 shadow-soft">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-navy-900 text-gold-300">
                  <Smartphone size={22} />
                </span>
                <h3 className="mt-5 text-3xl">M-Pesa</h3>
                <dl className="mt-4">
                  <Row label={giving.mpesaLabel} value={giving.mpesaNumber} />
                  <Row label="Account" value={giving.mpesaAccount} />
                </dl>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="h-full rounded-2xl bg-white p-8 shadow-soft">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-navy-900 text-gold-300">
                  <Landmark size={22} />
                </span>
                <h3 className="mt-5 text-3xl">Bank Transfer</h3>
                <dl className="mt-4">
                  <Row label="Bank" value={giving.bankName} />
                  <Row label="Account name" value={giving.bankAccountName} />
                  <Row label="Account number" value={giving.bankAccountNumber} />
                  <Row label="Branch" value={giving.bankBranch} />
                </dl>
              </div>
            </Reveal>
            <Reveal delay={200}>
              <div className="h-full rounded-2xl bg-white p-8 shadow-soft">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-navy-900 text-gold-300">
                  <HandHeart size={22} />
                </span>
                <h3 className="mt-5 text-3xl">Other Ways</h3>
                <p className="mt-4 text-sm leading-relaxed text-navy-900/70">{giving.other}</p>
              </div>
            </Reveal>
          </div>
          <p className="mx-auto mt-10 flex max-w-xl items-center justify-center gap-2 text-center text-sm text-navy-900/60">
            <ShieldCheck size={16} className="shrink-0 text-gold-600" />
            Always confirm payment details with church leadership before sending.
          </p>
        </div>
      </section>

      <section className="bg-navy-900 py-20 text-center text-white">
        <div className="container-x">
          <p className="mx-auto max-w-3xl font-display text-3xl italic sm:text-4xl">
            “Each of you should give what you have decided in your heart to give, not reluctantly
            or under compulsion, for God loves a cheerful giver.”
          </p>
          <p className="mt-6 text-sm font-bold uppercase tracking-[0.3em] text-gold-300">
            2 Corinthians 9:7
          </p>
          <span className="sr-only">{verse.ref}</span>
        </div>
      </section>
    </>
  );
}
