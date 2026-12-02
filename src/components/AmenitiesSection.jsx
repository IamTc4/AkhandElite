import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, Check } from 'lucide-react';
import { AMENITIES, FULL_AMENITIES_GROUPS } from '../data/projectData';

const AMENITY_FILTERS = [
  { id: 'all', label: 'All Highlights' },
  {
    id: 'wellness',
    label: 'Wellness & Nature',
    match: ['Wellness Lawn', 'Yoga & Meditation Deck', 'Elevated Jogging Track', 'Paved Pathways'],
  },
  {
    id: 'family',
    label: 'Family & Kids',
    match: ['Senior Citizen Corner', "Kid's Play Area", 'Interactive Podium Lobbies'],
  },
  {
    id: 'club',
    label: 'Clubhouse & Pool',
    match: [
      'Infinity Pool & Deck',
      'State-of-the-Art Gym',
      'Indoor Games Lounge',
      'Mini Theatre',
      'Banquet Hall',
      'Net Cricket Turf (4×25m)',
    ],
  },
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
    <section id="amenities" className="border-y border-[#E7E1D6] bg-white py-10 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6A32]">
              33+ Ways to Enjoy Your Life
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-bold leading-[1.12] text-[#1C1B19] sm:text-4xl">
              Curated Lifestyle Amenities
            </h2>
            <p className="mt-2 text-sm text-[#5A554E] sm:text-base">
              Across a 1-Acre Elevated Podium, 0.5-Acre Ground Plaza &amp; Two Grand Clubhouses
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
        <div className="mt-5 flex flex-wrap gap-2">
          {AMENITY_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                filter === f.id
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
          className="no-scrollbar mt-6 sm:mt-8 flex gap-4 sm:gap-6 overflow-x-auto scroll-smooth pb-3 snap-x snap-mandatory"
        >
          {visibleAmenities.map((item) => (
            <div key={item.title} className="group w-[260px] sm:w-[340px] shrink-0 snap-start">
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
              <h3 className="mt-3 font-serif text-lg sm:text-xl font-bold text-[#1C1B19]">{item.title}</h3>
            </div>
          ))}
        </div>

        {/* Complete 33-Amenity Directory (3 Zones) */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {FULL_AMENITIES_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-[#E7E1D6] bg-[#FAF8F4] p-5 sm:p-6"
            >
              <h3 className="font-serif text-lg font-bold text-[#1C1B19] border-b border-[#E7E1D6] pb-2.5">
                {group.title}
              </h3>
              <ul className="mt-3.5 grid grid-cols-1 gap-2 text-xs sm:text-[13px] text-[#4A4640]">
                {group.items.map((name) => (
                  <li key={name} className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#B08D57] mt-0.5" />
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-7 sm:mt-10 text-center">
          <button
            type="button"
            onClick={() => onOpenModal('amenities', 'Request Full Amenities & Floor Plan Brochure')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1C1B19] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#B08D57] cursor-pointer"
          >
            <Sparkles className="h-4 w-4 text-[#B08D57]" />
            Download Complete Amenities Brochure
          </button>
        </div>
      </div>
    </section>
  );
}
