import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { AMENITIES } from '../data/projectData';

const AMENITY_FILTERS = [
  { id: 'all', label: 'All Amenities' },
  { id: 'wellness', label: 'Wellness & Nature', match: ['Wellness Lawn', 'Yoga & Meditation Deck', 'Elevated Jogging Track', 'Paved Pathways'] },
  { id: 'family', label: 'Family & Kids', match: ['Senior Citizen Area', "Kid's Play Area", 'Podium Lobbies'] },
  { id: 'club', label: 'Clubhouse & Sports', match: ['Mini Theatre', 'Banquet Hall', 'Cricket Turf'] },
];

export default function AmenitiesSection({ onOpenModal }) {
  const trackRef = useRef(null);
  const [filter, setFilter] = useState('all');

  const currentFilter = AMENITY_FILTERS.find((f) => f.id === filter);
  const visibleAmenities =
    filter === 'all' || !currentFilter?.match
      ? AMENITIES
      : AMENITIES.filter((a) => currentFilter.match.includes(a.title));

  function scrollBy(dir) {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 340, behavior: 'smooth' });
  }

  return (
    <section id="amenities" className="border-y border-[#E7E1D6] bg-white py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6A32]">
              30+ Lifestyle Spaces
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold leading-[1.12] text-[#1C1B19] sm:text-4xl">
              Curated Amenities
            </h2>
            <p className="mt-2 text-sm text-[#5A554E] sm:text-base">
              Across a 1-Acre Open Podium &amp; Two Luxurious Clubhouses
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="Previous Amenities"
              className="rounded-full border border-[#DCD4C6] p-2.5 text-[#1C1B19] transition hover:border-[#B08D57] hover:bg-[#FAF8F4] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="Next Amenities"
              className="rounded-full border border-[#DCD4C6] p-2.5 text-[#1C1B19] transition hover:border-[#B08D57] hover:bg-[#FAF8F4] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {AMENITY_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${filter === f.id
                  ? 'border-[#1C1B19] bg-[#1C1B19] text-white'
                  : 'border-[#DCD4C6] bg-[#FAF8F4] text-[#4A4640] hover:border-[#B08D57]'
                }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div
          ref={trackRef}
          className="no-scrollbar mt-10 flex gap-6 overflow-x-auto scroll-smooth pb-3 snap-x snap-mandatory"
        >
          {visibleAmenities.map((item) => (
            <div
              key={item.title}
              className="group w-[290px] sm:w-[360px] shrink-0 snap-start"
            >
              <div className="aspect-[16/11] overflow-hidden rounded-2xl bg-[#EFECE5]">
                <img
                  src={item.image}
                  alt={`${item.title} at Techton Akhand, Vasai East`}
                  width={720}
                  height={495}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-[#1C1B19]">{item.title}</h3>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => onOpenModal('amenities', 'Request Full 30+ Amenities Brochure')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1C1B19] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#B08D57] cursor-pointer"
          >
            <Sparkles className="h-4 w-4 text-[#B08D57]" />
            Request Full 30+ Amenities List
          </button>
        </div>
      </div>
    </section>
  );
}
