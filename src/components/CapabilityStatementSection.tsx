import { useState } from 'react';
import { Download, Eye, Check, FileText } from 'lucide-react';
import { CAPABILITY_PROFILE, COMPANY_INFO, SERVICE_PRACTICES } from '../data/consultingData';

interface CapabilityStatementSectionProps {
  onOpenPreview: () => void;
}

function buildCapabilityHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Capability Statement — ${COMPANY_INFO.name}</title>
  <style>
    body { font-family: Arial, Helvetica, sans-serif; color: #0B1F3A; margin: 40px auto; max-width: 850px; line-height: 1.5; }
    header { border-bottom: 3px solid #C89B3C; padding-bottom: 16px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: flex-end; }
    h1 { margin: 0; font-size: 24px; color: #0B1F3A; }
    .tagline { color: #004E92; font-weight: bold; font-size: 14px; margin-top: 4px; }
    .meta { text-align: right; font-size: 12px; color: #334155; }
    h2 { font-size: 15px; color: #004E92; border-bottom: 1px solid #E2E8F0; padding-bottom: 6px; margin-top: 24px; }
    ul { padding-left: 18px; }
    li { margin-bottom: 6px; font-size: 13px; }
    table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 13px; }
    th, td { border: 1px solid #CBD5E1; padding: 8px 10px; text-align: left; }
    th { background: #F3F5F7; color: #0B1F3A; }
    footer { margin-top: 32px; border-top: 1px solid #CBD5E1; padding-top: 12px; font-size: 12px; color: #475569; }
  </style>
</head>
<body>
  <header>
    <div>
      <h1>${COMPANY_INFO.name}</h1>
      <div class="tagline">${COMPANY_INFO.tagline}</div>
    </div>
    <div class="meta">
      <div><strong>Capability Statement</strong></div>
      <div>${COMPANY_INFO.status}</div>
      <div>${COMPANY_INFO.email} | ${COMPANY_INFO.phone}</div>
    </div>
  </header>

  <section>
    <h2>Company Overview</h2>
    <p style="font-size: 13px;">
      ${COMPANY_INFO.name} is a veteran-owned small business providing military training, leadership development,
      Section 508 compliance services, workforce development, and executive seminars for federal agencies,
      Department of Defense organizations, prime contractors, state/local agencies, educational institutions,
      and commercial enterprises.
    </p>
  </section>

  <section>
    <h2>Core Competencies</h2>
    <ul>
      ${SERVICE_PRACTICES.map(
        (p) => `<li><strong>${p.title}:</strong> ${p.capabilities.join(', ')}</li>`,
      ).join('\n      ')}
    </ul>
  </section>

  <section>
    <h2>Key Differentiators</h2>
    <ul>
      ${CAPABILITY_PROFILE.differentiators.map((d) => `<li>${d}</li>`).join('\n      ')}
    </ul>
  </section>

  <section>
    <h2>Primary NAICS Codes</h2>
    <table>
      <thead>
        <tr><th>NAICS Code</th><th>Classification Description</th></tr>
      </thead>
      <tbody>
        ${CAPABILITY_PROFILE.naicsCodes
          .map((n) => `<tr><td><strong>${n.code}</strong></td><td>${n.title}</td></tr>`)
          .join('\n        ')}
      </tbody>
    </table>
  </section>

  <footer>
    ${COMPANY_INFO.name} · ${COMPANY_INFO.status} · UEI &amp; CAGE available upon contracting officer request.
  </footer>
</body>
</html>`;
}

export default function CapabilityStatementSection({
  onOpenPreview,
}: CapabilityStatementSectionProps) {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadStatement = () => {
    const htmlContent = buildCapabilityHtml();
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Sesson_Strategic_Solutions_Capability_Statement.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 4000);
  };

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="bg-[#0B1F3A] py-20 text-white lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Procurement Summary & Download CTAs */}
          <div className="space-y-6 lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#E3BF6B]">
              Contracting &amp; Procurement Readiness
            </p>
            <h2
              id="capabilities-heading"
              className="font-[family-name:var(--font-display)] text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl"
            >
              Capability Statement
            </h2>
            <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
              Built for contracting officers, small business liaisons, and prime contractor teaming
              leads. Review our core competencies, NAICS classifications, and differentiators, or
              download our formatted Capability Statement for procurement files.
            </p>

            {/* Key Differentiators */}
            <ul className="space-y-3 border-t border-white/15 pt-5">
              {CAPABILITY_PROFILE.differentiators.map((diff) => (
                <li key={diff} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E3BF6B]" />
                  <span>{diff}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleDownloadStatement}
                className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[#C89B3C] px-5 py-3 text-sm font-bold text-[#0B1F3A] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#D7AC4F] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {downloaded ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Statement Downloaded</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" />
                    <span>Download Capability Statement</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenPreview}
                className="inline-flex min-h-[44px] items-center gap-2 rounded border border-white/30 bg-white/5 px-5 py-3 text-sm font-medium text-white transition-colors duration-150 hover:border-white/60 hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
              >
                <Eye className="h-4 w-4 text-[#E3BF6B]" />
                <span>Print / Save as PDF</span>
              </button>
            </div>
          </div>

          {/* Right Column: Corporate Data & NAICS Classification Sheet */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-white/15 bg-white p-6 text-[#0B1F3A] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-[#004E92]" />
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0B1F3A]">
                      Corporate &amp; Contracting Profile
                    </h3>
                    <p className="text-xs text-slate-600">
                      {COMPANY_INFO.name} · {COMPANY_INFO.status}
                    </p>
                  </div>
                </div>
                <span className="font-[family-name:var(--font-mono)] text-xs font-medium text-[#004E92] tabular-nums">
                  Direct Award &amp; Teaming Ready
                </span>
              </div>

              {/* Quick Corporate Data Table */}
              <div className="mt-5 grid grid-cols-1 gap-4 border-b border-slate-200 pb-6 sm:grid-cols-3">
                <div>
                  <div className="text-xs font-medium text-slate-500">Business Classification</div>
                  <div className="mt-1 text-sm font-semibold text-[#0B1F3A]">
                    Veteran-Owned Small Business
                  </div>
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-500">Contracting Point</div>
                  <div className="mt-1 font-[family-name:var(--font-mono)] text-xs font-medium text-[#0B1F3A]">
                    {COMPANY_INFO.email}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-500">Registration Identifiers</div>
                  <div className="mt-1 text-sm font-semibold text-[#0B1F3A]">
                    UEI / CAGE Upon Request
                  </div>
                </div>
              </div>

              {/* Primary NAICS Table */}
              <div className="mt-6">
                <h4 className="text-xs font-semibold tracking-wide text-slate-500">
                  Primary NAICS Classifications
                </h4>
                <div className="mt-3 divide-y divide-slate-200 border-y border-slate-200">
                  {CAPABILITY_PROFILE.naicsCodes.map((item) => (
                    <div
                      key={item.code}
                      className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-6"
                    >
                      <span className="font-[family-name:var(--font-mono)] text-sm font-medium text-[#004E92] tabular-nums sm:w-24 shrink-0">
                        {item.code}
                      </span>
                      <span className="text-sm text-slate-700">{item.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
