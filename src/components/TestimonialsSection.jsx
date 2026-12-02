import { useState } from 'react';
import { Play, CalendarCheck, MessageCircle } from 'lucide-react';
import { TESTIMONIALS } from '../data/projectData';
import { buildWhatsAppUrl, pushGtmEvent } from '../utils/leadHandler';

export default function TestimonialsSection({ onOpenModal }) {
  const [playingId, setPlayingId] = useState(null);

  return (
    <section id="reviews" className="border-y border-[#E7E1D6] bg-white py-10 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6A32]">
            Community Stories
          </p>
          <h2 className="mt-2 font-serif text-2xl font-bold leading-[1.12] text-[#1C1B19] sm:text-4xl">
            Happy Homeowners
          </h2>
          <p className="mt-2 text-sm text-[#5A554E] sm:text-base">
            Hear directly from families who chose Techton Akhand
          </p>
        </div>

        <div className="mt-7 sm:mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((vid) => {
            const isPlaying = playingId === vid.id;
            return (
              <div
                key={vid.id}
                className="overflow-hidden rounded-2xl border border-[#E7E1D6] bg-[#1C1B19] aspect-video relative"
              >
                {isPlaying ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${vid.id}?autoplay=1&rel=0`}
                    title={vid.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlayingId(vid.id)}
                    aria-label={`Play ${vid.title}`}
                    className="group relative h-full w-full cursor-pointer"
                  >
                    <img
                      src={`https://i.ytimg.com/vi/${vid.id}/hqdefault.jpg`}
                      alt={vid.title}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-85 transition duration-300 group-hover:scale-105 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#B08D57] text-white shadow-lg transition group-hover:scale-110">
                        <Play className="h-6 w-6 fill-current ml-0.5" />
                      </span>
                    </div>
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onOpenModal('site_visit', 'Book Your Guided Site Visit')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1C1B19] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#B08D57] cursor-pointer"
          >
            <CalendarCheck className="h-4 w-4 text-[#B08D57]" />
            Experience Akhand in Person
          </button>
          <a
            href={buildWhatsAppUrl('Hi, I watched the homeowner stories and want to book a site visit for Techton Akhand.')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => pushGtmEvent('whatsapp_click', { source: 'testimonials' })}
            className="inline-flex items-center gap-2 rounded-lg border border-[#1E8E5A]/40 px-5 py-3 text-xs font-semibold text-[#1E8E5A] transition hover:bg-[#1E8E5A] hover:text-white"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Sales Desk
          </a>
        </div>
      </div>
    </section>
  );
}
