import { SectionShell } from '../components/Sections/SectionShell';
import { motion } from 'framer-motion';

export function Contact() {
  return (
    <main className="pt-24">
      <SectionShell
        eyebrow="Contact"
        title={<span className="text-white">Let’s design the right security cover for you.</span>}
        subtitle={<span className="text-slate-300">Share a few details and our security consultant will get back to you with a no-obligation site visit slot. For urgent requirements, you can also reach our 24/7 control room directly on phone.</span>}
      >
        <div className="grid gap-8 lg:grid-cols-[1.1fr,0.9fr]">
          <motion.form
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-panel space-y-4 rounded-3xl p-6 text-sm text-slate-200"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-slate-400">
                  Full Name
                </label>
                <input
                  className="w-full rounded-2xl border border-white/10 bg-black/50 px-3 py-2 text-sm text-white outline-none ring-brand-500/40 placeholder:text-slate-600 focus:border-brand-400 focus:ring-2 focus:bg-black/80 transition-all"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-400">
                  Company / Community
                </label>
                <input
                  className="w-full rounded-2xl border border-white/10 bg-black/50 px-3 py-2 text-sm text-white outline-none ring-brand-500/40 placeholder:text-slate-600 focus:border-brand-400 focus:ring-2 focus:bg-black/80 transition-all"
                  placeholder="Organisation name"
                />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-slate-400">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full rounded-2xl border border-white/10 bg-black/50 px-3 py-2 text-sm text-white outline-none ring-brand-500/40 placeholder:text-slate-600 focus:border-brand-400 focus:ring-2 focus:bg-black/80 transition-all"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-400">
                  Phone
                </label>
                <input
                  className="w-full rounded-2xl border border-white/10 bg-black/50 px-3 py-2 text-sm text-white outline-none ring-brand-500/40 placeholder:text-slate-600 focus:border-brand-400 focus:ring-2 focus:bg-black/80 transition-all"
                  placeholder="+91-"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs text-slate-400">
                Type of Facility
              </label>
              <select className="w-full rounded-2xl border border-white/10 bg-black/50 px-3 py-2 text-sm text-white outline-none ring-brand-500/40 focus:border-brand-400 focus:ring-2 focus:bg-black/80 transition-all">
                <option>Corporate Office</option>
                <option>IT / Tech Park</option>
                <option>Manufacturing / Industrial</option>
                <option>Warehouse / Logistics</option>
                <option>Residential Community</option>
                <option>Event / Temporary Cover</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs text-slate-400">
                Brief About Requirement
              </label>
              <textarea
                rows={4}
                className="w-full resize-none rounded-2xl border border-white/10 bg-black/50 px-3 py-2 text-sm text-white outline-none ring-brand-500/40 placeholder:text-slate-600 focus:border-brand-400 focus:ring-2 focus:bg-black/80 transition-all"
                placeholder="Number of gates, towers / blocks, sensitive areas, expected go-live timeline, etc."
              />
            </div>
            <button
              type="button"
              className="mt-2 w-full rounded-full bg-brand-600 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-[0_0_20px_rgba(245,158,11,0.4)] transition hover:bg-brand-500 hover:shadow-[0_0_30px_rgba(245,158,11,0.6)]"
            >
              Submit Enquiry
            </button>
            <p className="text-[11px] text-slate-500">
              This form is for enquiry only. Our team will call you to validate
              details and schedule a detailed site survey.
            </p>
          </motion.form>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4 text-sm text-slate-300"
          >
            <div className="glass-panel rounded-3xl p-5 border-l-4 border-l-brand-500">
              <h3 className="text-sm font-semibold text-white">
                24/7 Control Room
              </h3>
              <p className="mt-2 text-slate-300">
                Phone:{' '}
                <span className="font-semibold text-brand-300">
                  +91-98765-43210
                </span>
              </p>
              <p className="text-slate-300">
                Email:{' '}
                <span className="font-semibold text-brand-300">
                  control@crksecurity.in
                </span>
              </p>
              <p className="mt-3 text-xs text-slate-500">
                For emergencies, please call our control room directly instead
                of using the form.
              </p>
            </div>
            <div className="glass-panel rounded-3xl p-5 text-sm text-slate-300 border-l-4 border-l-brand-400">
              <h3 className="text-sm font-semibold text-white">
                Careers at CRK
              </h3>
              <p className="mt-2 text-slate-400">
                We regularly hire guards, supervisors and control room
                operators. If you are disciplined, courteous and willing to
                learn, we would love to meet you.
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Share your CV on{' '}
                <span className="font-semibold text-brand-300">
                  careers@crksecurity.in
                </span>{' '}
                or walk-in to our branch office.
              </p>
            </div>

            <div className="relative h-40 overflow-hidden rounded-3xl border border-white/10 group">
              <img
                src={`${import.meta.env.BASE_URL ?? '/'}images/Security-Guard-Employment-Opportunities.jpg`}
                alt="Branch Office"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <p className="absolute bottom-3 left-3 text-[10px] font-semibold text-white uppercase tracking-widest">Branch Operations</p>
            </div>
          </motion.div>
        </div>
      </SectionShell>
    </main>
  );
}


