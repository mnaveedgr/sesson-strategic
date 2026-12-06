import { useState } from 'react';
import { COMPANY_INFO } from '../data/consultingData';

export default function Footer() {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <footer className="border-t border-white/15 bg-[#0B1F3A] py-12 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-white/15 pb-10 md:grid-cols-12 md:items-center">
          {/* Logo Lockup Card */}
          <div className="md:col-span-5">
            <div className="inline-block rounded bg-white p-3.5">
              {!logoFailed ? (
                <img
                  src={COMPANY_INFO.logoPath}
                  alt={COMPANY_INFO.name}
                  referrerPolicy="no-referrer"
                  onError={() => setLogoFailed(true)}
                  className="h-14 w-auto object-contain"
                />
              ) : (
                <div className="px-2 py-1 font-[family-name:var(--font-display)] text-sm font-bold text-[#0B1F3A]">
                  {COMPANY_INFO.name}
                </div>
              )}
            </div>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-slate-300">
              {COMPANY_INFO.status} delivering military training, Section 508 compliance, and
              executive leadership seminars nationwide.
            </p>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-4">
            <div className="text-xs font-semibold tracking-wide text-white">Navigation</div>
            <ul className="mt-3 grid grid-cols-2 gap-y-2 text-sm">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#capabilities" className="hover:text-white transition-colors">
                  Capability Statement
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="md:col-span-3">
            <div className="text-xs font-semibold tracking-wide text-white">Direct Contact</div>
            <div className="mt-3 space-y-1.5 text-sm">
              <div>
                <a href={COMPANY_INFO.phoneHref} className="hover:text-white transition-colors">
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="break-all hover:text-white transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <div>&copy; {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.</div>
          <div>{COMPANY_INFO.tagline}</div>
        </div>
      </div>
    </footer>
  );
}
