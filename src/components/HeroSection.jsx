import { useEffect, useState } from 'react';
import {
  ShieldCheck,
  Building2,
  MapPin,
  ChevronLeft,
  ChevronRight,
  CalendarCheck,
  MessageCircle,
} from 'lucide-react';
import { HERO_SLIDES } from '../data/projectData';
import { buildWhatsAppUrl, pushGtmEvent } from '../utils/leadHandler';
import LeadForm from './LeadForm';

const HERO_STATS = [
  { label: 'Towers & Storeys', value: '3 Towers · G+33' },
  { label: '1 BHK Carpet', value: '440–501 sq.ft.' },
  { label: '2 BHK Carpet', value: '710–750 sq.ft.' },
  { label: 'Open Podium', value: '1.5 Acres Total' },
  { label: 'Grand Lobby', value: '26 ft · 10 ft Slab' },
];

export default function HeroSection({ onOpenModal, unlockedLead, onLeadUnlocked, onResetLead }) {
  const [active, setActive] = useState(0);
  const [overlayVisible, setOverlayVisible] = useState(false);

  useEffect(() => {
    const revealTimer = window.setTimeout(() => {
      setOverlayVisible(true);
    }, 5000);
    return () => window.clearTimeout(revealTimer);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative bg-[#1C1B19] text-white">
      {/* Exact-Aspect Hero Stage: Mobile 1080x1440 (3:4), Desktop 1920x850 */}
      <div className="relative w-full aspect-[3/4] md:aspect-[1920/850] overflow-hidden bg-[#1C1B19]">
        {/* Background Slides — Unobstructed & fully fitted edge-to-edge */}
        {HERO_SLIDES.map((slide, idx) => (
          <picture
            key={slide.desktop}
            className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ${
              idx === active ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <source media="(max-width: 767px)" srcSet={slide.mobile} />
            <img
              src={slide.desktop}
              alt={slide.alt}
              width={1920}
              height={850}
              loading={idx === 0 ? 'eager' : 'lazy'}
              fetchPriority={idx === 0 ? 'high' : 'auto'}
              decoding="async"
              className="h-full w-full object-contain"
            />
          </picture>
        ))}

        {/* Dark Scrim — Appears smoothly after 5 seconds */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            overlayVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          style={{
            background:
              'linear-gradient(100deg, rgba(18,17,15,0.88) 0%, rgba(18,17,15,0.62) 55%, rgba(18,17,15,0.74) 100%)',
          }}
        />

        {/* Foreground Overlay Content — Reveals smoothly after 5 seconds */}
        <div
          className={`absolute inset-0 z-10 flex items-center transition-all duration-700 ${
            overlayVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-3 pointer-events-none'
          }`}
        >
          <div className="mx-auto w-full max-w-7xl px-5 py-4 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-10">
              {/* Left Editorial Pitch */}
              <div className="lg:col-span-7 space-y-3 sm:space-y-3.5 xl:space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#B08D57]/50 bg-[#1C1B19]/75 px-3.5 py-1 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#E5C896] backdrop-blur-sm">
                  <MapPin className="h-3.5 w-3.5 text-[#B08D57]" />
                  Vasai East · Near Yashwant Smart City
                </div>

                <h1 className="font-serif text-2xl font-extrabold leading-[1.1] text-white sm:text-3xl md:text-[2.15rem] lg:text-[2.7rem] xl:text-[3.35rem]">
                  Sky-Rise Living Crafted for{' '}
                  <span className="italic font-bold text-[#E5C896]">Generations.</span>
                </h1>

                <p className="max-w-xl text-xs sm:text-sm text-white/85 leading-relaxed lg:text-base xl:text-[17px]">
                  Thoughtfully planned Vastu-compliant <strong className="font-semibold text-white">1 BHK (440–501 sq.ft.)</strong> &amp;{' '}
                  <strong className="font-semibold text-white">2 BHK (710–750 sq.ft.)</strong> residences in G+33 towers (IRA, ISA &amp; ORA) with a
                  1-Acre Open Podium, 26 ft Grand Lobby &amp; 33+ amenities.
                </p>

                {/* Primary Hero CTAs */}
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-0.5">
                  <button
                    type="button"
                    onClick={() => onOpenModal('site_visit', 'Book Your Guided Site Visit')}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#B08D57] px-4 py-2.5 sm:px-5 sm:py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#987542] cursor-pointer"
                  >
                    <CalendarCheck className="h-4 w-4" />
                    Book Site Visit
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      'Hi, I saw Techton Akhand online. Please share floor plans & best price.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => pushGtmEvent('whatsapp_click', { source: 'hero_cta' })}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#1E8E5A] px-4 py-2.5 sm:px-5 sm:py-3 text-xs font-semibold tracking-wide text-white transition hover:bg-[#177248]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Now
                  </a>
                </div>

                {/* Trust Strip */}
                <div className="flex flex-wrap gap-4 sm:gap-5 border-t border-white/15 pt-3 text-[11px] sm:text-xs text-white/85">
                  <span className="inline-flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-[#E5C896]" />
                    MahaRERA Registered
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-[#E5C896]" />
                    50+ Years Legacy (Since 1974)
                  </span>
                </div>
              </div>

              {/* Right Above-the-Fold Ivory Lead Card (Desktop lg+) */}
              <div className="hidden lg:block lg:col-span-5">
                <div className="rounded-2xl border border-[#E7E1D6] bg-[#FAF8F4] p-5 xl:p-6 text-[#1C1B19] shadow-2xl">
                  <div className="mb-3.5 border-b border-[#E7E1D6] pb-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8C6A32]">
                      Priority Enquiry &amp; Floor Plans
                    </p>
                    <h2 className="mt-1 font-serif text-xl xl:text-2xl font-bold leading-tight text-[#1C1B19]">
                      Unlock Unit Sizes &amp; Brochure
                    </h2>
                  </div>

                  <LeadForm
                    source="hero_above_fold"
                    submitLabel="Get Brochure & Floor Plans"
                    unlockedLead={unlockedLead}
                    onLeadUnlocked={onLeadUnlocked}
                    onResetLead={onResetLead}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Always-accessible Slide Controls */}
        <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-6 z-20 flex items-center gap-2 rounded-full border border-white/20 bg-black/45 px-2.5 py-1.5 backdrop-blur-sm">
          <button
            type="button"
            onClick={() => setActive((active - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
            className="rounded-full p-1 text-white transition hover:text-[#E5C896] cursor-pointer"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex gap-1.5">
            {HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  i === active ? 'w-6 bg-[#B08D57]' : 'w-2 bg-white/45'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setActive((active + 1) % HERO_SLIDES.length)}
            className="rounded-full p-1 text-white transition hover:text-[#E5C896] cursor-pointer"
            aria-label="Next Slide"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Lead Card below banner so the 3:4 / 1920x850 image is never stretched */}
      <div className="lg:hidden border-t border-white/10 bg-[#1C1B19] px-4 py-4 sm:px-8 sm:py-5">
        <div className="mx-auto max-w-xl rounded-2xl border border-[#E7E1D6] bg-[#FAF8F4] p-4 sm:p-5 text-[#1C1B19] shadow-xl">
          <div className="mb-3 border-b border-[#E7E1D6] pb-2.5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8C6A32]">
              Priority Enquiry &amp; Floor Plans
            </p>
            <h2 className="mt-1 font-serif text-xl font-bold leading-tight text-[#1C1B19]">
              Unlock Unit Sizes &amp; Brochure
            </h2>
          </div>

          <LeadForm
            source="hero_above_fold"
            submitLabel="Get Brochure & Floor Plans"
            unlockedLead={unlockedLead}
            onLeadUnlocked={onLeadUnlocked}
            onResetLead={onResetLead}
          />
        </div>
      </div>

      {/* Architectural Key Stats Ribbon */}
      <div className="relative z-10 border-t border-white/15 bg-black/70 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/10 sm:grid-cols-5">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="px-3 py-3 sm:px-5 sm:py-4 text-center">
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/70">
                {stat.label}
              </div>
              <div className="mt-0.5 font-sans text-base font-bold tracking-tight text-[#E5C896] tabular-nums sm:text-lg">
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
