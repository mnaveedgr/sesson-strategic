import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CORE_VALUES, TARGET_AUDIENCES } from '../data/consultingData';

interface AboutSectionProps {
  onSelectAudienceConsult: (sectorName: string) => void;
}

export default function AboutSection({ onSelectAudienceConsult }: AboutSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" aria-labelledby="about-heading" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Mission, Veteran-Owned Story & Leadership */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8 lg:col-span-6"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.08em] text-[#004E92]">
                About Sesson Strategic Solutions LLC
              </p>
              <h2
                id="about-heading"
                className="mt-3 font-[family-name:var(--font-display)] text-3xl leading-tight font-bold tracking-tight text-[#0B1F3A] sm:text-4xl"
              >
                Veteran-Owned Advisory Built for High-Stakes Execution
              </h2>
            </div>

            <div className="space-y-5 text-base leading-relaxed text-slate-600">
              <p>
                Sesson Strategic Solutions LLC is a veteran-owned consulting firm dedicated to
                raising operational readiness, statutory digital accessibility, and organizational
                leadership across government and commercial institutions.
              </p>
              <p>
                Founded on decades of real-world military command, staff planning, and federal
                compliance experience, our practice bridges the gap between strategic intent and
                day-to-day execution. We deliver structured, auditable solutions without unnecessary
                bureaucracy.
              </p>
            </div>

            {/* Mission & Leadership Pillars (Clean Hairline Separation, No Border-l-4) */}
            <div className="grid grid-cols-1 gap-6 border-t border-slate-200 pt-7 sm:grid-cols-2">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#0B1F3A]">
                  Our Mission
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  To equip decision-makers, military units, and federal teams with dependable
                  training and Section 508 compliance programs that produce measurable readiness.
                </p>
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#0B1F3A]">
                  Leadership &amp; Expertise
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Every engagement is guided by seasoned defense planners, certified accessibility
                  specialists, and executive facilitators committed to precision and accountability.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Target Markets & Organizations Served */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="rounded-lg border border-slate-200 bg-[#F3F5F7] p-6 sm:p-8">
              <div className="flex items-baseline justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0B1F3A]">
                    Sectors &amp; Organizations We Serve
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    Tailored advisory for contracting officers, program managers, and executives.
                  </p>
                </div>
                <span className="font-[family-name:var(--font-mono)] text-xs text-[#004E92] tabular-nums whitespace-nowrap shrink-0">
                  07 Sectors
                </span>
              </div>

              <div className="mt-4 divide-y divide-slate-200">
                {TARGET_AUDIENCES.map((sector) => (
                  <button
                    key={sector.code}
                    type="button"
                    onClick={() => onSelectAudienceConsult(sector.name)}
                    className="group flex w-full items-start justify-between gap-4 py-3.5 text-left transition-colors duration-150 hover:bg-white/70 px-2 -mx-2 rounded cursor-pointer focus-visible:outline-2 focus-visible:outline-[#004E92]"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="mt-0.5 font-[family-name:var(--font-mono)] text-xs font-medium text-[#004E92] tabular-nums">
                        {sector.code}
                      </span>
                      <div>
                        <div className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#0B1F3A] group-hover:text-[#004E92] transition-colors">
                          {sector.name}
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                          {sector.scope}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#004E92]"
                    />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Core Values Strip: Trust, Leadership, Readiness, Professionalism, Results */}
        <div className="mt-16 border-t border-slate-200 pt-12">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.08em] text-[#004E92]">
                Guiding Principles
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#0B1F3A]">
                Standards That Define Every Engagement
              </h3>
            </div>
            <p className="text-sm font-medium text-slate-600">
              Mission-Focused. Results-Driven.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-5">
            {CORE_VALUES.map((val) => (
              <div
                key={val.number}
                className="bg-white p-5 transition-colors duration-150 hover:bg-[#F3F5F7]"
              >
                <div className="font-[family-name:var(--font-mono)] text-xs font-medium text-[#004E92] tabular-nums">
                  {val.number}
                </div>
                <h4 className="mt-2 font-[family-name:var(--font-display)] text-base font-bold text-[#0B1F3A]">
                  {val.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
