import { FormEvent, useEffect, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Mail, Phone, MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../data/consultingData';

interface ContactSectionProps {
  preselectedPractice: string;
  preselectedSector: string;
}

interface FormState {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  sector: string;
  serviceInterest: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  organization?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const SECTOR_OPTIONS = [
  'Federal Government Agency',
  'Department of Defense Organization',
  'Military Unit / Command',
  'Prime Contractor',
  'State or Local Government Agency',
  'Educational Institution',
  'Commercial Organization',
];

const SERVICE_OPTIONS = [
  'General Consultation',
  'Military Training & Readiness',
  'Section 508 Compliance & Accessibility',
  'Professional Seminars & Workforce Development',
  'Prime / Subcontractor Teaming Inquiry',
];

export default function ContactSection({
  preselectedPractice,
  preselectedSector,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    sector: SECTOR_OPTIONS[0],
    serviceInterest: SERVICE_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedPractice) {
      setForm((prev) => ({ ...prev, serviceInterest: preselectedPractice }));
    }
  }, [preselectedPractice]);

  useEffect(() => {
    if (preselectedSector) {
      const matched =
        SECTOR_OPTIONS.find((s) =>
          s.toLowerCase().includes(preselectedSector.toLowerCase().split(' ')[0]),
        ) ?? preselectedSector;
      setForm((prev) => ({ ...prev, sector: matched }));
    }
  }, [preselectedSector]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!form.organization.trim()) {
      nextErrors.organization = 'Please enter your organization or agency.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    if (form.phone.trim() && form.phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone number or leave blank.';
    }
    if (form.message.trim().length < 15) {
      nextErrors.message = 'Please provide a brief scope overview (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      const refCode = `SSS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      setIsSubmitting(false);
      setSubmittedRef(refCode);
    }, 300);
  };

  const mailtoHref = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `Consultation Request: ${form.serviceInterest} — ${form.organization}`,
  )}&body=${encodeURIComponent(
    `Name: ${form.fullName}\nOrganization: ${form.organization}\nSector: ${form.sector}\nPhone: ${form.phone || 'Not provided'}\nPractice Area: ${form.serviceInterest}\n\nScope Summary:\n${form.message}`,
  )}`;

  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Contact Details & Engagement Steps */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.08em] text-[#004E92]">
                Contact &amp; Consultation
              </p>
              <h2
                id="contact-heading"
                className="mt-3 font-[family-name:var(--font-display)] text-3xl leading-tight font-bold tracking-tight text-[#0B1F3A] sm:text-4xl"
              >
                Schedule an Executive Consultation
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Connect directly with our leadership team to discuss training schedules, Section 508
                compliance deliverables, or subcontracting teaming opportunities.
              </p>
            </div>

            {/* Direct Phone & Email */}
            <div className="space-y-4 border-y border-slate-200 py-6">
              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#004E92]" />
                <div>
                  <div className="text-xs font-semibold text-slate-500">Direct Telephone</div>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="mt-0.5 inline-block font-[family-name:var(--font-mono)] text-sm font-medium text-[#0B1F3A] hover:text-[#004E92]"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#004E92]" />
                <div>
                  <div className="text-xs font-semibold text-slate-500">Business Email</div>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="mt-0.5 inline-block font-[family-name:var(--font-mono)] text-sm font-medium text-[#0B1F3A] hover:text-[#004E92] break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#004E92]" />
                <div>
                  <div className="text-xs font-semibold text-slate-500">Service Coverage</div>
                  <div className="mt-0.5 text-sm text-slate-700">{COMPANY_INFO.headquarters}</div>
                </div>
              </div>
            </div>

            {/* Consultation Process */}
            <div className="space-y-3">
              <h3 className="font-[family-name:var(--font-display)] text-sm font-bold text-[#0B1F3A]">
                What Happens Next
              </h3>
              <ol className="space-y-2.5 text-sm text-slate-600">
                <li>
                  <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#004E92]">
                    01.
                  </span>{' '}
                  Principal review of your training or compliance scope within one business day.
                </li>
                <li>
                  <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#004E92]">
                    02.
                  </span>{' '}
                  Focused 30-minute discovery briefing covering timeline, requirements, and contract vehicle.
                </li>
                <li>
                  <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#004E92]">
                    03.
                  </span>{' '}
                  Actionable proposal with clear deliverables, milestones, and readiness metrics.
                </li>
              </ol>
            </div>
          </div>

          {/* Right Column: Validated Consultation Form */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-slate-200 bg-[#F3F5F7] p-6 sm:p-8">
              {submittedRef ? (
                <div role="status" aria-live="polite" className="space-y-6 bg-white p-6 rounded border border-slate-200">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#004E92]" />
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0B1F3A]">
                        Consultation Request Prepared
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        Reference{' '}
                        <span className="font-[family-name:var(--font-mono)] font-semibold text-[#0B1F3A]">
                          {submittedRef}
                        </span>{' '}
                        · Your inquiry for <strong>{form.serviceInterest}</strong> has been validated.
                      </p>
                    </div>
                  </div>

                  <div className="rounded border border-slate-200 bg-[#F3F5F7] p-4 text-sm text-slate-700 space-y-1.5">
                    <div>
                      <strong>Contact:</strong> {form.fullName} ({form.email})
                    </div>
                    <div>
                      <strong>Organization:</strong> {form.organization} · {form.sector}
                    </div>
                    <div>
                      <strong>Scope:</strong> {form.message}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[#0B1F3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#004E92]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Send Directly via Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setForm((prev) => ({ ...prev, message: '' }));
                      }}
                      className="inline-flex min-h-[44px] items-center rounded border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-[#0B1F3A] transition-colors hover:bg-slate-100 cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold text-[#0B1F3A]"
                      >
                        Full Name <span className="text-[#004E92]">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Jordan Vance"
                        className="mt-1.5 min-h-[44px] w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:border-[#004E92] focus:ring-2 focus:ring-[#004E92]/20 focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="organization"
                        className="block text-xs font-semibold text-[#0B1F3A]"
                      >
                        Organization / Agency <span className="text-[#004E92]">*</span>
                      </label>
                      <input
                        id="organization"
                        name="organization"
                        type="text"
                        required
                        value={form.organization}
                        onChange={(e) => setForm({ ...form, organization: e.target.value })}
                        placeholder="Department, Command, or Company"
                        className="mt-1.5 min-h-[44px] w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:border-[#004E92] focus:ring-2 focus:ring-[#004E92]/20 focus:outline-none"
                      />
                      {errors.organization && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.organization}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-[#0B1F3A]">
                        Work Email <span className="text-[#004E92]">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@agency.gov"
                        className="mt-1.5 min-h-[44px] w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:border-[#004E92] focus:ring-2 focus:ring-[#004E92]/20 focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold text-[#0B1F3A]">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="(555) 234-5678"
                        className="mt-1.5 min-h-[44px] w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:border-[#004E92] focus:ring-2 focus:ring-[#004E92]/20 focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="sector" className="block text-xs font-semibold text-[#0B1F3A]">
                        Organization Sector
                      </label>
                      <select
                        id="sector"
                        name="sector"
                        value={form.sector}
                        onChange={(e) => setForm({ ...form, sector: e.target.value })}
                        className="mt-1.5 min-h-[44px] w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] focus:border-[#004E92] focus:ring-2 focus:ring-[#004E92]/20 focus:outline-none"
                      >
                        {SECTOR_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="serviceInterest"
                        className="block text-xs font-semibold text-[#0B1F3A]"
                      >
                        Primary Practice Area
                      </label>
                      <select
                        id="serviceInterest"
                        name="serviceInterest"
                        value={form.serviceInterest}
                        onChange={(e) => setForm({ ...form, serviceInterest: e.target.value })}
                        className="mt-1.5 min-h-[44px] w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] focus:border-[#004E92] focus:ring-2 focus:ring-[#004E92]/20 focus:outline-none"
                      >
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-[#0B1F3A]">
                      Project Scope &amp; Timeline <span className="text-[#004E92]">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Outline your training goals, Section 508 remediation volume, seminar audience, or target timeline..."
                      className="mt-1.5 w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:border-[#004E92] focus:ring-2 focus:ring-[#004E92]/20 focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-slate-500">
                      Direct inquiries routed to {COMPANY_INFO.email}.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group inline-flex min-h-[44px] items-center gap-2 rounded bg-[#0B1F3A] px-6 py-3 text-sm font-bold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#004E92] disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004E92]"
                    >
                      <span>{isSubmitting ? 'Preparing...' : 'Request Consultation'}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
