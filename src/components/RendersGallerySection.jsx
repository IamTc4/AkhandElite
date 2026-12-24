import { useState } from 'react';
import { Expand, X, ChevronLeft, ChevronRight, FileDown, PlayCircle, CalendarCheck, CheckCircle2 } from 'lucide-react';
import { RENDERS, SITE_WALKTHROUGH } from '../data/projectData';
import { pushGtmEvent } from '../utils/leadHandler';

const RENDER_TABS = [
  { id: 'all', label: 'All Renders' },
  { id: 'exterior', label: 'Towers & Elevation' },
  { id: 'podium', label: 'Podium & Pool' },
  { id: 'clubhouse', label: 'Lobby, Retail & Club' },
];

export default function RendersGallerySection({ onOpenModal }) {
  const [tab, setTab] = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const visible = tab === 'all' ? RENDERS : RENDERS.filter((r) => r.category === tab);

  function openLightbox(idx) {
    setLightboxIdx(idx);
  }

  function stepLightbox(dir) {
    if (lightboxIdx === null) return;
    setLightboxIdx((lightboxIdx + dir + visible.length) % visible.length);
  }

  return (
    <section id="renders" className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-16 lg:px-12 lg:py-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6A32]">
            Architectural Visuals · IRA, ISA &amp; ORA
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-bold leading-[1.12] text-[#1C1B19] sm:text-4xl">
            Site Walkthrough &amp; Lifestyle Renders
          </h2>
          <p className="mt-2 text-sm text-[#5A554E] sm:text-base">
            Watch the full on-site walkthrough video and preview the G+33 sky-rise facade, 1-acre podium, infinity pool &amp; clubhouse.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenModal('brochure', 'Download Renders & Floor Plans')}
          className="self-start sm:self-auto shrink-0 inline-flex items-center gap-2 rounded-lg bg-[#1C1B19] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#B08D57] cursor-pointer"
        >
          <FileDown className="h-4 w-4 text-[#B08D57]" />
          Get Brochure
        </button>
      </div>

      {/* Featured Full Site Walkthrough Video */}
      <div className="mt-6 sm:mt-8 overflow-hidden rounded-2xl border border-[#2C2A27] bg-[#1C1B19] text-white shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-8 bg-black">
            <div className="aspect-video w-full">
              <video
                controls
                playsInline
                preload="metadata"
                poster={SITE_WALKTHROUGH.posterUrl}
                onPlay={() => pushGtmEvent('site_video_play', { source: 'renders_section' })}
                className="h-full w-full bg-black object-contain"
              >
                <source src={SITE_WALKTHROUGH.videoUrl} type="video/mp4" />
                Your browser does not support HTML5 video.
              </video>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between p-5 sm:p-7">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B08D57]/40 bg-[#B08D57]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5C896]">
                <PlayCircle className="h-3.5 w-3.5" />
                {SITE_WALKTHROUGH.eyebrow}
              </span>

              <h3 className="mt-3 font-serif text-xl sm:text-2xl font-bold leading-snug text-white">
                {SITE_WALKTHROUGH.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                {SITE_WALKTHROUGH.description}
              </p>

              <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-xs text-white/85">
                {SITE_WALKTHROUGH.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B08D57]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onOpenModal('site_visit', 'Book a Guided Site Visit')}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#B08D57] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#997843] cursor-pointer"
            >
              <CalendarCheck className="h-4 w-4" />
              Book Guided Site Visit
            </button>
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="mt-5 sm:mt-7 flex flex-wrap gap-2">
        {RENDER_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              tab === t.id
                ? 'border-[#1C1B19] bg-[#1C1B19] text-white'
                : 'border-[#DCD4C6] bg-white text-[#4A4640] hover:border-[#B08D57]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Responsive Gallery Grid */}
      <div className="mt-6 sm:mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-5">
        {visible.map((item, idx) => (
          <button
            key={item.title}
            type="button"
            onClick={() => openLightbox(idx)}
            className="group relative overflow-hidden rounded-xl sm:rounded-2xl border border-[#E7E1D6] bg-white text-left transition hover:border-[#B08D57] hover:shadow-lg cursor-pointer"
          >
            <div className="aspect-[4/3] overflow-hidden bg-[#EFECE5]">
              <img
                src={item.image}
                alt={`${item.title} — Techton Akhand Vasai East`}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <span className="absolute right-2 top-2 rounded-full bg-black/55 p-1.5 text-white opacity-90 sm:opacity-0 transition group-hover:opacity-100">
              <Expand className="h-3.5 w-3.5" />
            </span>
            <div className="p-2.5 sm:p-3">
              <p className="text-xs sm:text-[13px] font-bold leading-snug text-[#1C1B19] line-clamp-2">
                {item.title}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxIdx !== null && visible[lightboxIdx] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIdx(null);
          }}
        >
          <div className="relative w-full max-w-4xl">
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close render preview"
              className="absolute -top-11 right-0 rounded-full bg-white/15 p-2 text-white hover:bg-white/25 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="overflow-hidden rounded-2xl bg-[#1C1B19] border border-white/15">
              <img
                src={visible[lightboxIdx].image}
                alt={visible[lightboxIdx].title}
                className="max-h-[75vh] w-full object-contain bg-black"
              />
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 text-white">
                <p className="text-sm font-semibold">{visible[lightboxIdx].title}</p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepLightbox(-1)}
                    aria-label="Previous render"
                    className="rounded-full border border-white/25 p-1.5 hover:border-[#B08D57] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepLightbox(1)}
                    aria-label="Next render"
                    className="rounded-full border border-white/25 p-1.5 hover:border-[#B08D57] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
