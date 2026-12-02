import { ArrowRight } from 'lucide-react';
import { PILLARS } from '../../data/services';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';

const Services = () => (
  <section id="services" aria-labelledby="services-title" className="bg-night py-24 text-white lg:py-32">
    <Container>
      <SectionHeading
        id="services-title"
        tone="dark"
        eyebrow="Services"
        title="Consult, build, automate, grow."
        intro="Four connected capabilities that follow how organisations actually adopt technology: decide what’s worth doing, build it properly, remove the manual work, then use it to reach the people you serve."
      />

      {/* Client journey */}
      <ol
        className="reveal mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-4"
        aria-label="Client journey"
      >
        {PILLARS.map((p, i) => (
          <li key={p.id} className="relative bg-night p-5 sm:p-6">
            <span className="font-mono text-xs text-white/45">{p.number}</span>
            <p className="mt-2 flex items-center gap-2 text-xl font-bold tracking-tight sm:text-2xl">
              {p.name}
              {i < PILLARS.length - 1 && (
                <ArrowRight size={18} className="hidden text-white/35 md:block" aria-hidden="true" />
              )}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {PILLARS.map((p, i) => (
          <article
            key={p.id}
            id={p.id}
            aria-labelledby={`${p.id}-title`}
            className="reveal flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
            style={{ '--reveal-delay': `${(i % 2) * 80}ms` }}
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 id={`${p.id}-title`} className="text-2xl font-bold tracking-tight">
                {p.name}
              </h3>
              <span className="font-mono text-xs text-white/40">{p.number}</span>
            </div>
            <p className="mb-6 mt-3 text-lg font-medium leading-snug text-white">{p.tagline}</p>

            {p.stages ? (
              <dl className="mt-auto space-y-2 border-t border-white/10 pt-5" aria-label={`${p.name} services`}>
                {p.stages.map((st) => (
                  <div key={st.name} className="grid grid-cols-[5.25rem_1fr] items-baseline gap-x-3 text-sm">
                    <dt className="font-semibold text-white">{st.name}</dt>
                    <dd className="text-white/70">{st.items}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <ul className="mt-auto flex flex-wrap gap-2 border-t border-white/10 pt-5" aria-label={`${p.name} services`}>
                {p.offerings.map((o) => (
                  <li key={o} className="rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-white/75">
                    {o}
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>

    </Container>
  </section>
);

export default Services;
