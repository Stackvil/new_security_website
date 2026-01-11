import { SectionShell } from '../components/Sections/SectionShell';

const testimonials = [
  {
    name: 'Vikram Arora',
    role: 'COO, Regional Retail Chain',
    quote:
      'Their store security teams have helped us drastically reduce pilferage and improve customer experience at the same time.'
  },
  {
    name: 'Divya Menon',
    role: 'Secretary, Premium Apartment Association',
    quote:
      'From guard behaviour to visitor management and patrolling, CRK has brought structure and discipline to our community.'
  },
  {
    name: 'Col. (Retd.) S. Nair',
    role: 'Chief Security Advisor, Manufacturing Conglomerate',
    quote:
      'They are one of the few private security firms that understand industrial safety and crisis protocols thoroughly.'
  }
];

export function Testimonials() {
  return (
    <main className="pt-24">
      <SectionShell
        eyebrow="Testimonials"
        title="What our clients say about working with CRK."
      >
        <div className="mb-6 text-xs text-slate-500 uppercase tracking-widest">
          Feedback from verified clients across retail, commercial and industrial sectors.
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <article
              key={t.name}
              className="glass-panel flex flex-col justify-between rounded-3xl p-6 hover:border-brand-500/30 transition-all border-l-4 border-l-accent-400"
            >
              <p className="text-sm text-slate-300 italic">“{t.quote}”</p>
              <div className="mt-6 text-xs text-slate-500">
                <p className="font-semibold text-white">{t.name}</p>
                <p className="text-brand-400 mt-1">{t.role}</p>
              </div>
            </article>
          ))}
        </div>
      </SectionShell>
    </main>
  );
}


