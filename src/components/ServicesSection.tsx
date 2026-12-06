import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICE_PRACTICES, ServicePractice } from '../data/consultingData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

type FilterOption = 'all' | ServicePractice['id'];

const FILTER_TABS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All Practices' },
  { id: 'military-training', label: 'Military Training' },
  { id: 'section-508', label: 'Section 508 Compliance' },
  { id: 'professional-seminars', label: 'Professional Seminars' },
];

const DELIVERY_ENGAGEMENT_MODELS = [
  {
    id: 'federal-508',
    practice: 'Section 508 Compliance',
    title: 'Rapid Document Remediation & Portal Audit',
    summary:
      'Designed for contracting officers and agency web teams preparing high-volume PDFs, forms, and public portals for statutory Section 508 and WCAG 2.1 AA review.',
    steps: [
      '01. Baseline automated and manual assistive-technology evaluation',
      '02. Full tagging, reading-order, and structural PDF/office remediation',
      '03. Conformance verification report and team compliance briefing',
    ],
  },
  {
    id: 'unit-readiness',
    practice: 'Military Training',
    title: 'Multi-Echelon Staff & Exercise Architecture',
    summary:
      'Structured planning and exercise support for military commands and defense prime partners validating operational workflows and staff decision-making.',
    steps: [
      '01. Training objectives alignment and mission scenario scripting',
      '02. Doctrinal staff training workshops and tabletop rehearsal',
      '03. Facilitated execution and actionable after-action review',
    ],
  },
  {
    id: 'executive-seminars',
    practice: 'Professional Seminars',
    title: 'Workforce Readiness & Executive Leadership Cohort',
    summary:
      'Focused seminars for public agencies, universities, and enterprise teams strengthening leadership alignment, communication discipline, and team accountability.',
    steps: [
      '01. Leadership diagnostic and cohort curriculum customization',
      '02. Interactive onsite or virtual executive seminar delivery',
      '03. Applied 90-day team effectiveness and communication playbook',
    ],
  },
];

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [activeModelIndex, setActiveModelIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const visiblePractices =
    activeFilter === 'all'
      ? SERVICE_PRACTICES
      : SERVICE_PRACTICES.filter((p) => p.id === activeFilter);

  const activeModel = DELIVERY_ENGAGEMENT_MODELS[activeModelIndex];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-y border-slate-200 bg-[#F3F5F7] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Practice Filter */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#004E92]">
              Core Consulting Practices
            </p>
            <h2
              id="services-heading"
              className="mt-3 font-[family-name:var(--font-display)] text-3xl leading-tight font-bold tracking-tight text-[#0B1F3A] sm:text-4xl"
            >
              Disciplined Training, Accessibility, and Workforce Advisory
            </h2>
          </div>

          {/* Functional Segmented Filter Bar */}
          <div
            role="group"
            aria-label="Filter consulting practices"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#004E92] ${
                    isSelected
                      ? 'bg-[#0B1F3A] text-white'
                      : 'text-slate-600 hover:bg-[#F3F5F7] hover:text-[#0B1F3A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid of Core Practice Areas */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {visiblePractices.map((practice, index) => {
            const isHeroSpan = activeFilter === 'all' && index === 0;
            const colSpanClass =
              activeFilter !== 'all'
                ? 'lg:col-span-12'
                : isHeroSpan
                  ? 'lg:col-span-12'
                  : 'lg:col-span-6';

            return (
              <motion.article
                key={practice.id}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className={`${colSpanClass} group flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#004E92]/50 sm:p-8`}
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-slate-100 pb-4">
                    <div className="flex items-baseline gap-3">
                      <span className="font-[family-name:var(--font-mono)] text-sm font-medium text-[#004E92] tabular-nums">
                        {practice.number}.
                      </span>
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-[#0B1F3A] sm:text-2xl">
                        {practice.title}
                      </h3>
                    </div>
                    <span className="font-[family-name:var(--font-mono)] text-xs font-medium text-slate-600 tabular-nums">
                      {practice.outcomesMetric}
                    </span>
                  </div>

                  <div
                    className={`mt-6 grid grid-cols-1 gap-8 ${
                      isHeroSpan || activeFilter !== 'all' ? 'lg:grid-cols-12' : ''
                    }`}
                  >
                    <div
                      className={
                        isHeroSpan || activeFilter !== 'all' ? 'lg:col-span-6' : ''
                      }
                    >
                      <p className="text-sm font-semibold text-[#004E92]">
                        {practice.tagline}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {practice.description}
                      </p>
                      <p className="mt-4 text-xs text-slate-500">
                        {practice.audienceFit}
                      </p>
                    </div>

                    <div
                      className={
                        isHeroSpan || activeFilter !== 'all' ? 'lg:col-span-6' : ''
                      }
                    >
                      <div className="text-xs font-semibold tracking-wide text-slate-500">
                        Included Capabilities
                      </div>
                      <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {practice.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2.5 text-sm font-medium text-[#0B1F3A]"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B3C]" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                  <span className="text-xs text-slate-500">{practice.outcomesContext}</span>
                  <button
                    type="button"
                    onClick={() => onSelectService(practice.title)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded bg-[#F3F5F7] px-4 py-2 text-xs font-semibold text-[#0B1F3A] transition-colors duration-150 hover:bg-[#0B1F3A] hover:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#004E92]"
                  >
                    <span>Inquire About {practice.shortTitle}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Adjacent Engagement Delivery Slider / Selector */}
        <div className="mt-10 rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.08em] text-[#004E92]">
                Delivery Methodology
              </p>
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#0B1F3A]">
                Structured Execution From Scope to Sign-Off
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Inspect how our consulting engagements move from initial operational or compliance
                review to measurable organizational readiness.
              </p>

              <div className="flex flex-col gap-2 pt-2">
                {DELIVERY_ENGAGEMENT_MODELS.map((model, idx) => {
                  const isActive = idx === activeModelIndex;
                  return (
                    <button
                      key={model.id}
                      type="button"
                      onClick={() => setActiveModelIndex(idx)}
                      className={`flex min-h-[44px] items-center justify-between rounded border px-4 py-2.5 text-left text-sm font-semibold transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#004E92] ${
                        isActive
                          ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white'
                          : 'border-slate-200 bg-[#F3F5F7] text-[#0B1F3A] hover:border-[#004E92]/40'
                      }`}
                    >
                      <span>{model.practice}</span>
                      <span
                        className={`font-[family-name:var(--font-mono)] text-xs tabular-nums ${
                          isActive ? 'text-[#E3BF6B]' : 'text-slate-500'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-[#F3F5F7] p-6 lg:col-span-7 sm:p-8">
              <div className="text-xs font-semibold text-[#004E92]">
                {activeModel.practice} · Engagement Model
              </div>
              <h4 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-[#0B1F3A]">
                {activeModel.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {activeModel.summary}
              </p>

              <div className="mt-6 space-y-3 border-t border-slate-200 pt-5">
                {activeModel.steps.map((step) => (
                  <div
                    key={step}
                    className="rounded border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-[#0B1F3A]"
                  >
                    {step}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
