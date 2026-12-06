import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import { CAPABILITY_PROFILE, COMPANY_INFO, SERVICE_PRACTICES } from '../data/consultingData';

interface CapabilityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CapabilityModal({ isOpen, onClose }: CapabilityModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="capability-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/75 p-4 backdrop-blur-xs"
    >
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl">
        {/* Modal Toolbar */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 bg-[#F3F5F7] px-6 py-4">
          <div>
            <h2
              id="capability-modal-title"
              className="font-[family-name:var(--font-display)] text-base font-bold text-[#0B1F3A]"
            >
              Capability Statement — Print Preview
            </h2>
            <p className="text-xs text-slate-600">
              Use your browser&apos;s print dialog and choose &ldquo;Save as PDF&rdquo; for a crisp PDF copy.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[40px] items-center gap-2 rounded bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#004E92] cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Capability Statement preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded border border-slate-300 bg-white text-slate-700 transition-colors hover:bg-slate-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Document Sheet */}
        <div id="capability-print-sheet" className="overflow-y-auto p-8 text-[#0B1F3A]">
          <div className="flex flex-wrap items-center justify-between gap-6 border-b-2 border-[#C89B3C] pb-6">
            <img
              src={COMPANY_INFO.logoPath}
              alt={COMPANY_INFO.name}
              referrerPolicy="no-referrer"
              className="h-20 w-auto object-contain"
            />
            <div className="text-right text-xs text-slate-600">
              <div className="font-[family-name:var(--font-display)] text-sm font-bold text-[#0B1F3A]">
                CAPABILITY STATEMENT
              </div>
              <div className="mt-1 font-medium text-[#004E92]">{COMPANY_INFO.status}</div>
              <div className="mt-1">{COMPANY_INFO.email}</div>
              <div>{COMPANY_INFO.phone}</div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="space-y-6 md:col-span-7">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-sm font-bold tracking-wide text-[#004E92]">
                  COMPANY OVERVIEW
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  {COMPANY_INFO.name} is a veteran-owned consulting firm delivering military
                  readiness training, Section 508 digital accessibility compliance, leadership
                  development, and workforce seminars to federal government agencies, Department of
                  Defense commands, prime contractors, state/local agencies, educational
                  institutions, and commercial enterprises.
                </p>
              </div>

              <div>
                <h3 className="font-[family-name:var(--font-display)] text-sm font-bold tracking-wide text-[#004E92]">
                  CORE COMPETENCIES
                </h3>
                <div className="mt-3 space-y-3">
                  {SERVICE_PRACTICES.map((p) => (
                    <div key={p.id}>
                      <div className="text-xs font-bold text-[#0B1F3A]">
                        {p.number}. {p.title}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-600">
                        {p.capabilities.join(' · ')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6 md:col-span-5">
              <div className="rounded border border-slate-200 bg-[#F3F5F7] p-4">
                <h3 className="font-[family-name:var(--font-display)] text-xs font-bold tracking-wide text-[#004E92]">
                  PRIMARY NAICS CODES
                </h3>
                <ul className="mt-2.5 space-y-2 text-xs text-slate-700">
                  {CAPABILITY_PROFILE.naicsCodes.map((n) => (
                    <li key={n.code}>
                      <span className="font-[family-name:var(--font-mono)] font-semibold text-[#0B1F3A] tabular-nums">
                        {n.code}
                      </span>{' '}
                      — {n.title}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-[family-name:var(--font-display)] text-xs font-bold tracking-wide text-[#004E92]">
                  KEY DIFFERENTIATORS
                </h3>
                <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs text-slate-700">
                  {CAPABILITY_PROFILE.differentiators.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
