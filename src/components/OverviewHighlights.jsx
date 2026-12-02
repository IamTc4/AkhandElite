import {
  Trees,
  Ruler,
  Sparkles,
  Store,
  Award,
  Sun,
  Building2,
  Layers,
  FileDown,
  MessageCircle,
  CalendarCheck,
  ArrowUpRight,
} from 'lucide-react';
import { HIGHLIGHTS } from '../data/projectData';
import { buildWhatsAppUrl, pushGtmEvent } from '../utils/leadHandler';

const ICON_MAP = { Trees, Ruler, Sparkles, Store, Award, Sun, Building2, Layers };

export default function OverviewHighlights({ onOpenModal }) {
  return (
    <>
      {/* OVERVIEW */}
      <section id="overview" className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-16 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#E7E1D6] bg-white p-2">
              <img
                src="./assets/overview/overview-lifestyle.webp"
                alt="Akhand Lifestyle at Vasai East"
                width={700}
                height={800}
                loading="lazy"
                className="aspect-[4/4.2] sm:aspect-[4/4.5] w-full rounded-xl object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4 sm:space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6A32]">
              Madhuban Township · Yashwant Smart City, Vasai East
            </p>
            <h2 className="font-serif text-2xl font-bold leading-[1.12] text-[#1C1B19] sm:text-4xl lg:text-[2.75rem]">
              Live the Akhand Life
            </h2>
            <p className="text-sm sm:text-base text-[#4A4640] leading-relaxed lg:text-[17px]">
              Techton Akhand (Codename The Elite) brings three G+33 sky-rise towers — <strong>IRA, ISA &amp; ORA</strong> — to Madhuban Township, Vasai East, pairing a 26 ft grand stilt lobby with light-filled Vastu-compliant residences.
            </p>
            <p className="text-sm sm:text-base text-[#4A4640] leading-relaxed">
              Designed around a 1-Acre elevated landscaped podium, 0.5-acre ground plaza, 2 grand clubhouses with an infinity pool, and 18,000 sq.ft. of high-street retail.
            </p>

            <div className="grid grid-cols-3 gap-3 sm:gap-4 border-y border-[#E7E1D6] py-4 sm:py-5">
              <div>
                <div className="font-serif text-xl font-extrabold tracking-tight text-[#1C1B19] tabular-nums sm:text-3xl">G+33</div>
                <div className="mt-0.5 text-[11px] sm:text-xs font-medium text-[#5A554E]">3 Sky-Rise Towers</div>
              </div>
              <div>
                <div className="font-serif text-xl font-extrabold tracking-tight text-[#1C1B19] tabular-nums sm:text-3xl">1.5 Acre</div>
                <div className="mt-0.5 text-[11px] sm:text-xs font-medium text-[#5A554E]">Podium &amp; Plaza</div>
              </div>
              <div>
                <div className="font-serif text-xl font-extrabold tracking-tight text-[#1C1B19] tabular-nums sm:text-3xl">33+</div>
                <div className="mt-0.5 text-[11px] sm:text-xs font-medium text-[#5A554E]">Lifestyle Amenities</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenModal('brochure', 'Download Project Brochure')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#1C1B19] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#B08D57] cursor-pointer"
              >
                <FileDown className="h-4 w-4 text-[#B08D57]" />
                Download Brochure
              </button>
              <a
                href={buildWhatsAppUrl('Hi, please share the Techton Akhand brochure & tower details.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => pushGtmEvent('whatsapp_click', { source: 'overview' })}
                className="inline-flex items-center gap-2 rounded-lg border border-[#1E8E5A]/40 px-5 py-3 text-xs font-semibold text-[#1E8E5A] transition hover:bg-[#1E8E5A] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT HIGHLIGHTS */}
      <section className="relative overflow-hidden border-y border-[#E7E1D6] bg-gradient-to-b from-white via-[#FAF8F4]/70 to-white py-10 sm:py-16 lg:py-24">
        {/* Subtle warm ambient radial accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-[#B08D57]/8 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#B08D57]/35 bg-[#FAF8F4] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6A32]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B08D57]" />
              Crafted Proportions
            </span>
            <h2 className="mt-3 font-serif text-2xl font-extrabold leading-[1.12] text-[#1C1B19] sm:text-4xl lg:text-[2.75rem]">
              Project Highlights
            </h2>
            <p className="mt-2.5 text-sm text-[#5A554E] sm:text-base leading-relaxed">
              Thoughtfully crafted lifestyle features at Akhand, Vasai East
            </p>
          </div>

          <div className="mt-8 sm:mt-12 grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = ICON_MAP[item.icon] || Building2;
              const isFeatured = Boolean(item.featured);
              const indexLabel = String(idx + 1).padStart(2, '0');

              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() =>
                    onOpenModal('brochure', `Explore ${item.metric} ${item.title}`)
                  }
                  className={`group relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer ${
                    isFeatured
                      ? 'border-[#B08D57]/50 bg-[#1C1B19] text-white shadow-md'
                      : 'border-[#E7E1D6] bg-white text-[#1C1B19] hover:border-[#B08D57]/60 hover:bg-[#FAF8F4]'
                  }`}
                >
                  <div>
                    {/* Top Row: Icon + Architectural Index & Category Tag */}
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-colors duration-300 ${
                          isFeatured
                            ? 'border-[#B08D57]/40 bg-[#B08D57]/15 text-[#E5C896] group-hover:bg-[#B08D57] group-hover:text-white'
                            : 'border-[#E7E1D6] bg-[#FAF8F4] text-[#B08D57] group-hover:border-[#B08D57] group-hover:bg-[#B08D57] group-hover:text-white'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>

                      <div className="text-right">
                        <span
                          className={`block font-serif text-xs font-bold tracking-widest tabular-nums ${
                            isFeatured ? 'text-[#E5C896]/70' : 'text-[#B08D57]/80'
                          }`}
                        >
                          {indexLabel}
                        </span>
                        {item.tag && (
                          <span
                            className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                              isFeatured
                                ? 'bg-white/10 text-[#E5C896]'
                                : 'bg-[#FAF8F4] text-[#8C6A32] border border-[#E7E1D6]'
                            }`}
                          >
                            {item.tag}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Hero Architectural Metric */}
                    {item.metric && (
                      <div
                        className={`mt-6 font-serif text-2xl font-extrabold tracking-tight tabular-nums ${
                          isFeatured ? 'text-[#E5C896]' : 'text-[#8C6A32]'
                        }`}
                      >
                        {item.metric}
                      </div>
                    )}

                    {/* Title & Detail */}
                    <h3
                      className={`mt-1 font-sans text-base font-bold leading-snug ${
                        isFeatured ? 'text-white' : 'text-[#1C1B19]'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`mt-1.5 text-sm leading-relaxed ${
                        isFeatured ? 'text-white/75' : 'text-[#5A554E]'
                      }`}
                    >
                      {item.detail}
                    </p>
                  </div>

                  {/* Subtle Bottom Hover Affordance */}
                  <div className="mt-5 flex items-center justify-between border-t border-current/10 pt-3.5 text-xs font-semibold">
                    <span
                      className={
                        isFeatured
                          ? 'text-[#E5C896]/85 group-hover:text-[#E5C896]'
                          : 'text-[#8C6A32]/85 group-hover:text-[#1C1B19]'
                      }
                    >
                      View details
                    </span>
                    <ArrowUpRight
                      className={`h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        isFeatured ? 'text-[#E5C896]' : 'text-[#B08D57]'
                      }`}
                    />
                  </div>

                  {/* Animated Gold Accent Rule */}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-[#B08D57] to-[#E5C896] transition-all duration-300 group-hover:w-full"
                  />
                </button>
              );
            })}
          </div>

          {/* High-Converting Architectural Action Strip */}
          <div className="mt-8 sm:mt-12 rounded-2xl border border-[#B08D57]/35 bg-[#1C1B19] p-5 sm:p-8 text-white shadow-xl flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 sm:gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E5C896]">
                Complete Master Layout &amp; Specifications
              </p>
              <h3 className="mt-1.5 font-serif text-2xl font-bold text-white sm:text-3xl">
                Experience Every Detail in the Official Brochure
              </h3>
              <p className="mt-1.5 text-sm text-white/75">
                Includes podium zone plan, 1 &amp; 2 BHK floor layouts, clubhouse highlights, and launch payment schedule.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenModal('brochure', 'Download Brochure & Floor Plans')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#B08D57] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#987542] cursor-pointer"
              >
                <FileDown className="h-4 w-4" />
                Download Brochure &amp; Floor Plans
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('site_visit', 'Book Your Guided Site Visit')}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:border-[#B08D57] hover:text-[#E5C896] cursor-pointer"
              >
                <CalendarCheck className="h-4 w-4 text-[#B08D57]" />
                Book Site Visit
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
