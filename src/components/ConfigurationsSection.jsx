import { Check, FileText, LayoutGrid, MessageCircle, Share2 } from 'lucide-react';
import { CONFIGURATIONS } from '../data/projectData';
import { buildWhatsAppUrl, pushGtmEvent } from '../utils/leadHandler';

export default function ConfigurationsSection({ onOpenModal }) {
  return (
    <section id="config" className="mx-auto max-w-7xl px-6 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6A32]">
          Private Residences
        </p>
        <h2 className="mt-3 font-serif text-3xl font-bold leading-[1.12] text-[#1C1B19] sm:text-4xl">
          Configurations &amp; Pricing
        </h2>
        <p className="mt-4 text-sm text-[#5A554E] sm:text-base leading-relaxed">
          Spacious 1 BHK &amp; 2 BHK homes in Vasai East designed for natural light and cross-ventilation
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 max-w-4xl mx-auto">
        {CONFIGURATIONS.map((cfg) => (
          <article
            key={cfg.id}
            className={`relative flex flex-col justify-between rounded-2xl border p-8 sm:p-10 transition ${cfg.featured
                ? 'border-[#B08D57] bg-[#1C1B19] text-white'
                : 'border-[#E7E1D6] bg-white text-[#1C1B19]'
              }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <span
                  className={`text-xs font-semibold uppercase tracking-[0.16em] ${cfg.featured ? 'text-[#E5C896]' : 'text-[#8C6A32]'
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
                className={`mt-3 font-serif text-3xl sm:text-4xl font-extrabold tracking-tight ${cfg.featured ? 'text-white' : 'text-[#1C1B19]'
                  }`}
              >
                {cfg.type}
              </h3>

              <div className="mt-4 flex items-baseline justify-between border-y border-current/15 py-4">
                <div>
                  <span className={`block text-xs font-medium uppercase tracking-wider ${cfg.featured ? 'text-white/65' : 'text-[#6B655D]'}`}>
                    Carpet Area
                  </span>
                  <span className="mt-0.5 block text-base font-bold tabular-nums">{cfg.area}</span>
                </div>
                <div className="text-right">
                  <span className={`block text-xs font-medium uppercase tracking-wider ${cfg.featured ? 'text-white/65' : 'text-[#6B655D]'}`}>
                    Starting From
                  </span>
                  <span className="mt-0.5 block font-sans text-2xl sm:text-3xl font-extrabold tracking-tight tabular-nums text-[#B08D57]">
                    {cfg.price}
                  </span>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm">
                {cfg.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#B08D57]" />
                    <span className={cfg.featured ? 'text-white/85' : 'text-[#4A4640]'}>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 space-y-2.5">
              <button
                type="button"
                onClick={() =>
                  onOpenModal('cost_sheet', `Get ${cfg.type} Cost Sheet`, `${cfg.type} (${cfg.price})`)
                }
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#B08D57] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#987542] cursor-pointer"
              >
                <FileText className="h-4 w-4" />
                Get {cfg.type} Cost Sheet
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenModal('floor_plan', `Request ${cfg.type} Floor Plan`, `${cfg.type} (${cfg.price})`)
                  }
                  className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2.5 text-xs font-semibold transition cursor-pointer ${cfg.featured
                      ? 'border-white/25 text-white hover:border-[#B08D57]'
                      : 'border-[#DCD4C6] text-[#1C1B19] hover:border-[#B08D57]'
                    }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5 text-[#B08D57]" />
                  Floor Plan
                </button>

                <a
                  href={buildWhatsAppUrl(
                    `Hi, please share the ${cfg.type} (${cfg.area}, ${cfg.price}) cost sheet and availability at Techton Akhand.`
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

      {/* 1 BHK vs 2 BHK Side-by-Side Comparison (SEO Featured Snippet + Buyer Clarity) */}
      <div className="mt-10 mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[#E7E1D6] bg-white">
        <div className="border-b border-[#E7E1D6] bg-[#FAF8F4] px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1C1B19]">
            1 BHK vs 2 BHK Quick Comparison — Vasai East
          </h3>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(
              'Check out Techton Akhand in Vasai East — 1 BHK from ₹39.99 Lacs* & 2 BHK from ₹62.99 Lacs* with 1 Acre Podium & G+33 Towers: https://akhandplus.in/'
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
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#E7E1D6] text-xs uppercase tracking-wider text-[#6B655D]">
                <th className="px-6 py-3.5 font-semibold">Feature</th>
                <th className="px-6 py-3.5 font-semibold text-[#1C1B19]">1 BHK Residence</th>
                <th className="px-6 py-3.5 font-semibold text-[#8C6A32]">2 BHK Residence</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EBE1] text-[#4A4640]">
              <tr>
                <td className="px-6 py-3 font-medium text-[#1C1B19]">Carpet Area</td>
                <td className="px-6 py-3 tabular-nums">440 – 501 sq.ft.</td>
                <td className="px-6 py-3 tabular-nums font-semibold text-[#1C1B19]">710 – 750 sq.ft.</td>
              </tr>
              <tr>
                <td className="px-6 py-3 font-medium text-[#1C1B19]">Starting Price</td>
                <td className="px-6 py-3 tabular-nums font-bold text-[#1C1B19]">₹39.99 Lacs*</td>
                <td className="px-6 py-3 tabular-nums font-bold text-[#8C6A32]">₹62.99 Lacs*</td>
              </tr>
              <tr>
                <td className="px-6 py-3 font-medium text-[#1C1B19]">Floor-to-Floor Height</td>
                <td className="px-6 py-3">10 ft Clear</td>
                <td className="px-6 py-3">10 ft Clear</td>
              </tr>
              <tr>
                <td className="px-6 py-3 font-medium text-[#1C1B19]">Balcony &amp; Amenities</td>
                <td className="px-6 py-3">4 ft Wide Balcony · 30+ Amenities</td>
                <td className="px-6 py-3">4 ft Wide Balcony · Two Clubhouses</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Floor Plan Interactive Request Strip */}
      <div className="mt-8 mx-auto max-w-4xl rounded-2xl border border-[#E7E1D6] bg-white p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8C6A32]">
            Detailed Unit &amp; Tower Plans
          </p>
          <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1C1B19]">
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
