import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, Download, Pause, Play, Check } from 'lucide-react';
import { COMPANY_INFO, HERO_SLIDES, READINESS_STRIP } from '../data/consultingData';

interface HeroSliderProps {
  onSelectServiceAndConsult: (serviceLabel: string) => void;
  onJumpToCapabilities: () => void;
}

export default function HeroSlider({
  onSelectServiceAndConsult,
  onJumpToCapabilities,
}: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (isPaused || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, shouldReduceMotion]);

  const currentSlide = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="home"
      aria-label="Strategic Consulting Overview"
      className="relative overflow-hidden bg-[#0B1F3A] text-white"
    >
      {/* Full-bleed Hero Slider Background Photography with Measured Contrast Scrim */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <AnimatePresence mode="sync">
          {!failedSlides[currentSlide.id] && (
            <motion.img
              key={currentSlide.id}
              src={currentSlide.backgroundImage}
              alt={currentSlide.backgroundAlt}
              referrerPolicy="no-referrer"
              onError={() =>
                setFailedSlides((prev) => ({ ...prev, [currentSlide.id]: true }))
              }
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          )}
        </AnimatePresence>

        {/* Multi-stop Navy Contrast Scrim ensuring >= 4.5:1 WCAG AA legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A]/95 via-[#0B1F3A]/82 to-[#0B1F3A]/68" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-transparent to-[#0B1F3A]/55" />
      </div>

      {/* Subtle directional gold horizon hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C89B3C]/70 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-14 sm:px-6 lg:px-8 lg:pt-16 lg:pb-18">
        {/* Slider Navigation Tabs & Playback Controls */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4">
          <div
            role="tablist"
            aria-label="Practice Focus Slides"
            className="flex flex-wrap items-center gap-2"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`min-h-[40px] rounded px-3.5 py-2 text-xs font-medium tracking-wide transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C] ${
                    isActive
                      ? 'bg-[#004E92] text-white ring-1 ring-[#C89B3C]/60'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {slide.tabLabel}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume slide rotation' : 'Pause slide rotation'}
              className="inline-flex h-10 w-10 items-center justify-center rounded border border-white/20 text-slate-200 transition-colors duration-150 hover:border-[#C89B3C] hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
            >
              {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="inline-flex h-10 w-10 items-center justify-center rounded border border-white/20 text-slate-200 transition-colors duration-150 hover:border-[#C89B3C] hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="inline-flex h-10 w-10 items-center justify-center rounded border border-white/20 text-slate-200 transition-colors duration-150 hover:border-[#C89B3C] hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Main 2-Column Balanced Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Dominant Editorial Proposition */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <p className="text-xs font-medium tracking-[0.06em] text-[#E3BF6B]">
                  {currentSlide.kicker}
                </p>

                <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-bold tracking-tight text-white">
                  {currentSlide.headline}
                </h1>

                <p className="max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                  {currentSlide.summary}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Primary & Secondary Call-to-Action Row */}
            <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onSelectServiceAndConsult(currentSlide.primaryPractice)}
                className="group inline-flex min-h-[44px] items-center gap-2.5 rounded bg-[#C89B3C] px-6 py-3 text-sm font-bold text-[#0B1F3A] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#D7AC4F] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Request Consultation</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onJumpToCapabilities}
                className="inline-flex min-h-[44px] items-center gap-2 rounded border border-white/30 bg-white/5 px-5 py-3 text-sm font-medium text-white transition-all duration-150 hover:border-white/60 hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B3C]"
              >
                <Download className="h-4 w-4 text-[#E3BF6B]" />
                <span>Capability Statement</span>
              </button>
            </div>
          </div>

          {/* Right Column: Official Identity Panel & Active Slide Executive Brief */}
          <div className="flex flex-col lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-lg border border-white/15 bg-white p-6 text-[#0B1F3A] shadow-sm sm:p-7">
              {/* Official Brand Logo */}
              <div className="border-b border-slate-200 pb-5">
                {!logoFailed ? (
                  <img
                    src={COMPANY_INFO.logoPath}
                    alt="Sesson Strategic Solutions LLC — Mission-Focused. Results-Driven."
                    referrerPolicy="no-referrer"
                    onError={() => setLogoFailed(true)}
                    className="mx-auto h-auto max-h-28 w-auto object-contain"
                  />
                ) : (
                  <div className="py-4 text-center">
                    <div className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-[#0B1F3A]">
                      {COMPANY_INFO.name}
                    </div>
                    <div className="mt-1 text-sm font-medium text-[#004E92]">
                      {COMPANY_INFO.tagline}
                    </div>
                  </div>
                )}
              </div>

              {/* Active Slide Briefing */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${currentSlide.id}-panel`}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="mt-5 flex-1 space-y-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-[family-name:var(--font-mono)] text-xs font-medium text-[#004E92] tabular-nums">
                        {currentSlide.indexLabel} / 03
                      </div>
                      <h2 className="mt-1 font-[family-name:var(--font-display)] text-lg font-bold text-[#0B1F3A]">
                        {currentSlide.visualTitle}
                      </h2>
                      <p className="mt-0.5 text-xs text-slate-600">
                        {currentSlide.visualSubtitle}
                      </p>
                    </div>
                  </div>

                  {/* Clean Architectural Vector Diagram */}
                  <div className="rounded border border-slate-200 bg-[#F3F5F7] p-4">
                    <ul className="space-y-2.5">
                      {currentSlide.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#004E92]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Slide Progress Indicator Bar */}
              <div className="mt-5 flex items-center gap-2 pt-2">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={`Go to slide ${idx + 1}: ${slide.visualTitle}`}
                    onClick={() => setActiveIndex(idx)}
                    className="group flex-1 py-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#004E92]"
                  >
                    <span
                      className={`block h-1 w-full rounded-full transition-colors duration-200 ${
                        idx === activeIndex
                          ? 'bg-[#C89B3C]'
                          : 'bg-slate-200 group-hover:bg-slate-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Readiness Strip below the Hero Split */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {READINESS_STRIP.map((item) => (
            <div
              key={item.label}
              className="bg-[#0B1F3A]/85 p-5 backdrop-blur-sm transition-colors duration-150 hover:bg-[#10294B]/95"
            >
              <div className="text-xs font-medium text-slate-300">{item.label}</div>
              <div className="mt-1.5 font-[family-name:var(--font-mono)] text-xl font-medium text-[#E3BF6B] tabular-nums">
                {item.metric}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
