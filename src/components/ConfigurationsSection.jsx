import { useState } from 'react';
import { Check, FileText, LayoutGrid, MessageCircle, Share2, Ruler, Layers } from 'lucide-react';
import { CONFIGURATIONS, INTERNAL_SPECS, PROJECT_SIZE_SPECS } from '../data/projectData';
import { buildWhatsAppUrl, pushGtmEvent } from '../utils/leadHandler';

export default function ConfigurationsSection({ onOpenModal }) {
  const [showSpecs, setShowSpecs] = useState(false);

  return (
    <section id="config" className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-16 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6A32]">
          Private Residences · Unit Sizes &amp; Floor Plans
        </p>
        <h2 className="mt-2 font-serif text-2xl font-bold leading-[1.12] text-[#1C1B19] sm:text-4xl">
          Configurations &amp; Project Size View
        </h2>
        <p className="mt-2.5 text-sm text-[#5A554E] sm:text-base leading-relaxed">
          Spacious 1 BHK &amp; 2 BHK Vastu-compliant homes across 3 G+33 towers (IRA, ISA &amp; ORA) with 10 ft slab-to-slab height
        </p>
      </div>

      {/* 1 BHK & 2 BHK Cards — Focus on Unit Sizes & Floor Plans */}
      <div className="mt-8 sm:mt-12 grid grid-cols-1 gap-5 sm:gap-8 md:grid-cols-2 max-w-4xl mx-auto">
        {CONFIGURATIONS.map((cfg) => (
          <article
            key={cfg.id}
            className={`relative flex flex-col justify-between rounded-2xl border p-6 sm:p-8 transition ${
              cfg.featured
                ? 'border-[#B08D57] bg-[#1C1B19] text-white'
                : 'border-[#E7E1D6] bg-white text-[#1C1B19]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-xs font-semibold uppercase tracking-[0.16em] ${
                    cfg.featured ? 'text-[#E5C896]' : 'text-[#8C6A32]'
                  }`}
                >
                  {cfg.subtitle}
                </span>
                {cfg.featured && (
                  <span className="rounded-full bg-[#B08D57] px-3 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                    Most Preferred
                  </span>
                )}
              </div>

              <h3
                className={`mt-2.5 font-serif text-3xl sm:text-4xl font-extrabold tracking-tight ${
                  cfg.featured ? 'text-white' : 'text-[#1C1B19]'
                }`}
              >
                {cfg.type}
              </h3>

              <div className="mt-4 flex items-baseline justify-between border-y border-current/15 py-3.5 sm:py-4">
                <div>
                  <span
                    className={`block text-xs font-medium uppercase tracking-wider ${
                      cfg.featured ? 'text-white/65' : 'text-[#6B655D]'
                    }`}
                  >
                    RERA Carpet Area
                  </span>
                  <span className="mt-0.5 block font-sans text-xl sm:text-2xl font-extrabold tracking-tight tabular-nums text-[#B08D57]">
                    {cfg.area}
                  </span>
                </div>
                <div className="text-right">
                  <span
                    className={`block text-xs font-medium uppercase tracking-wider ${
                      cfg.featured ? 'text-white/65' : 'text-[#6B655D]'
                    }`}
                  >
                    Private Deck
                  </span>
                  <span className="mt-0.5 block text-sm font-bold">{cfg.balcony}</span>
                </div>
              </div>

              <ul className="mt-4 space-y-2 text-sm">
                {cfg.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#B08D57]" />
                    <span className={cfg.featured ? 'text-white/85' : 'text-[#4A4640]'}>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                onClick={() =>
                  onOpenModal('floor_plan', `Request ${cfg.type} Floor Plan & Sizes`, `${cfg.type} (${cfg.area})`)
                }
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#B08D57] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#987542] cursor-pointer"
              >
                <LayoutGrid className="h-4 w-4" />
                Get {cfg.type} Floor Plan &amp; Details
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenModal('availability', `Check ${cfg.type} Availability`, `${cfg.type} (${cfg.area})`)
                  }
                  className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2.5 text-xs font-semibold transition cursor-pointer ${
                    cfg.featured
                      ? 'border-white/25 text-white hover:border-[#B08D57]'
                      : 'border-[#DCD4C6] text-[#1C1B19] hover:border-[#B08D57]'
                  }`}
                >
                  <FileText className="h-3.5 w-3.5 text-[#B08D57]" />
                  Unit Availability
                </button>

                <a
                  href={buildWhatsAppUrl(
                    `Hi, please share the ${cfg.type} (${cfg.area}) floor plan and availability at Techton Akhand.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => pushGtmEvent('whatsapp_click', { source: `config_${cfg.id}` })}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#1E8E5A]/40 bg-[#1E8E5A]/10 px-3 py-2.5 text-xs font-semibold text-[#1E8E5A] transition hover:bg-[#1E8E5A] hover:text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Full Project Size & Scale View */}
      <div className="mt-7 sm:mt-10 mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[#E7E1D6] bg-white">
        <div className="border-b border-[#E7E1D6] bg-[#FAF8F4] px-5 py-3.5 sm:px-6 sm:py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Ruler className="h-4 w-4 text-[#B08D57]" />
            <h3 className="font-serif text-base sm:text-xl font-bold text-[#1C1B19]">
              Full Project Scale &amp; Size Overview
            </h3>
          </div>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(
              'Check out Techton Akhand (Codename The Elite) in Vasai East — G+33 Towers (IRA, ISA & ORA), 1 BHK (440–501 sq.ft.) & 2 BHK (710–750 sq.ft.), 1.5 Acre Podium & Plaza: https://akhandelite.in/'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => pushGtmEvent('share_whatsapp', { source: 'config_table' })}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCD4C6] bg-white px-3 py-1.5 text-xs font-semibold text-[#1C1B19] transition hover:border-[#B08D57]"
          >
            <Share2 className="h-3.5 w-3.5 text-[#B08D57]" />
            Share with Family
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-px bg-[#E7E1D6]">
          {PROJECT_SIZE_SPECS.map((spec) => (
            <div key={spec.label} className="bg-white p-4">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8C6A32]">
                {spec.label}
              </div>
              <div className="mt-1 text-sm font-bold text-[#1C1B19] leading-snug">{spec.value}</div>
            </div>
          ))}
        </div>

        {/* Side-by-Side 1 BHK vs 2 BHK Table */}
        <div className="overflow-x-auto border-t border-[#E7E1D6]">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#E7E1D6] bg-[#FAF8F4]/60 text-xs uppercase tracking-wider text-[#6B655D]">
                <th className="px-4 py-3 sm:px-6 font-semibold">Dimension / Spec</th>
                <th className="px-4 py-3 sm:px-6 font-semibold text-[#1C1B19]">1 BHK Residence</th>
                <th className="px-4 py-3 sm:px-6 font-semibold text-[#8C6A32]">2 BHK Residence</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EBE1] text-[#4A4640]">
              <tr>
                <td className="px-4 py-2.5 sm:px-6 font-medium text-[#1C1B19]">RERA Carpet Area</td>
                <td className="px-4 py-2.5 sm:px-6 tabular-nums font-bold text-[#1C1B19]">440 – 501 sq.ft.</td>
                <td className="px-4 py-2.5 sm:px-6 tabular-nums font-bold text-[#8C6A32]">710 – 750 sq.ft.</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 sm:px-6 font-medium text-[#1C1B19]">Ceiling Height</td>
                <td className="px-4 py-2.5 sm:px-6">10 ft Slab (9.5 ft Clear)</td>
                <td className="px-4 py-2.5 sm:px-6">10 ft Slab (9.5 ft Clear)</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 sm:px-6 font-medium text-[#1C1B19]">Balcony</td>
                <td className="px-4 py-2.5 sm:px-6">4 ft Wide Balcony</td>
                <td className="px-4 py-2.5 sm:px-6">4 ft Wide Balcony</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 sm:px-6 font-medium text-[#1C1B19]">Towers &amp; Amenities</td>
                <td className="px-4 py-2.5 sm:px-6">IRA, ISA &amp; ORA · 33+ Amenities</td>
                <td className="px-4 py-2.5 sm:px-6">IRA, ISA &amp; ORA · 2 Grand Clubhouses</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Toggleable Internal Apartment Specifications */}
        <div className="border-t border-[#E7E1D6] bg-[#FAF8F4] px-5 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={() => setShowSpecs(!showSpecs)}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8C6A32] hover:text-[#1C1B19] cursor-pointer"
          >
            <Layers className="h-4 w-4" />
            {showSpecs ? 'Hide Internal Flat Specifications' : 'View Internal Flat Specifications (Flooring, Kitchen, Bath & Electrical)'}
          </button>

          {showSpecs && (
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 pb-2">
              {INTERNAL_SPECS.map((group) => (
                <div key={group.category} className="rounded-xl border border-[#E7E1D6] bg-white p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#8C6A32]">
                    {group.category}
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-xs text-[#4A4640]">
                    {group.items.map((it) => (
                      <li key={it} className="flex items-start gap-1.5">
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#B08D57] mt-0.5" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Floor Plan Interactive Request Strip */}
      <div className="mt-6 sm:mt-8 mx-auto max-w-4xl rounded-2xl border border-[#E7E1D6] bg-white p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8C6A32]">
            Detailed Unit &amp; Tower Plans
          </p>
          <h3 className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-[#1C1B19]">
            Need 1 BHK or 2 BHK Floor Plans &amp; Typical Floor Layout?
          </h3>
        </div>
        <button
          type="button"
          onClick={() => onOpenModal('floor_plan', 'Request All Floor Plans')}
          className="shrink-0 rounded-lg bg-[#1C1B19] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#B08D57] cursor-pointer"
        >
          Request Floor Plans
        </button>
      </div>
    </section>
  );
}
