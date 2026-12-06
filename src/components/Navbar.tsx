import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/consultingData';

interface NavbarProps {
  onRequestConsultation: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onRequestConsultation }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:h-[72px] sm:px-6 lg:px-8">
        {/* Zone 1: Official Header Logo */}
        <a
          href="#home"
          aria-label={COMPANY_INFO.name}
          className="flex items-center shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#004E92]"
        >
          {!logoFailed ? (
            <img
              src={COMPANY_INFO.logoPath}
              alt={COMPANY_INFO.name}
              referrerPolicy="no-referrer"
              onError={() => setLogoFailed(true)}
              className="h-11 w-auto object-contain sm:h-14"
            />
          ) : (
            <span className="font-[family-name:var(--font-display)] text-base font-bold tracking-tight text-[#0B1F3A] whitespace-nowrap sm:text-lg">
              {COMPANY_INFO.shortName}
            </span>
          )}
        </a>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium text-slate-600 transition-colors duration-150 hover:text-[#0B1F3A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#004E92]"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-[#C89B3C] transition-transform duration-150 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRequestConsultation}
            className="hidden sm:inline-flex items-center justify-center rounded bg-[#0B1F3A] px-4 py-2 text-xs font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#004E92] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004E92]"
          >
            Request Consultation
          </button>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded border border-slate-200 text-[#0B1F3A] transition-colors hover:bg-[#F3F5F7] md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004E92]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-slate-200 bg-white px-4 py-4 md:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded px-3 text-sm font-medium text-slate-700 transition-colors hover:bg-[#F3F5F7] hover:text-[#0B1F3A]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onRequestConsultation();
                }}
                className="flex min-h-[44px] w-full items-center justify-center rounded bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#004E92] cursor-pointer"
              >
                Request Consultation
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
