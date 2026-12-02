import { useState } from 'react';
import { MapPin, Lock, ChevronDown, CalendarCheck, Phone, MessageCircle, Train, Landmark, TrendingUp } from 'lucide-react';
import { FAQS, LOCATION_CATEGORIES, PROJECT } from '../data/projectData';
import { buildWhatsAppUrl, pushGtmEvent } from '../utils/leadHandler';

export default function LocationFaqSection({ onOpenModal, unlockedLead }) {
  const [activeTab, setActiveTab] = useState(LOCATION_CATEGORIES[0].id);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const currentCat =
    LOCATION_CATEGORIES.find((c) => c.id === activeTab) || LOCATION_CATEGORIES[0];

  return (
    <>
      {/* LOCATION & CONNECTIVITY */}
      <section id="location" className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-16 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Google Map — Locked until lead form is submitted */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#E7E1D6] bg-white p-2">
              {unlockedLead ? (
                mapLoaded ? (
                  <iframe
                    src={PROJECT.mapEmbedUrl}
                    title="Techton Akhand Location Map"
                    width="100%"
                    height="480"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-[400px] sm:h-[480px] w-full rounded-xl border-0"
                  />
                ) : (
                  <div className="flex h-[400px] sm:h-[480px] flex-col items-center justify-center rounded-xl bg-[#EFECE5] p-6 text-center">
                    <MapPin className="h-10 w-10 text-[#B08D57]" />
                    <h3 className="mt-3 font-serif text-2xl font-semibold text-[#1C1B19]">
                      Techton Akhand · Vasai East
                    </h3>
                    <p className="mt-1 max-w-sm text-xs text-[#5A554E] leading-relaxed">
                      {PROJECT.salesGalleryAddress}
                    </p>
                    <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setMapLoaded(true)}
                        className="rounded-lg bg-[#1C1B19] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#B08D57] cursor-pointer"
                      >
                        Load Interactive Map
                      </button>
                      <a
                        href={PROJECT.mapDirectionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg border border-[#DCD4C6] bg-white px-4 py-2.5 text-xs font-semibold text-[#1C1B19] hover:border-[#B08D57]"
                      >
                        Open Google Maps
                      </a>
                    </div>
                  </div>
                )
              ) : (
                <div className="flex h-[360px] sm:h-[460px] flex-col items-center justify-center rounded-xl bg-gradient-to-br from-[#1C1B19] via-[#262420] to-[#1C1B19] p-6 text-center text-white">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#B08D57]/40 bg-[#B08D57]/15 text-[#E5C896]">
                    <Lock className="h-6 w-6" />
                  </div>
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E5C896]">
                    Vasai East · Yashwant Smart City Pocket
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-bold text-white">
                    Sales Gallery Address &amp; Map Pin Locked
                  </h3>
                  <p className="mt-2 max-w-sm text-xs sm:text-sm text-white/75 leading-relaxed">
                    Submit a quick enquiry to immediately unlock the exact Sales Gallery address, live interactive map, and Google Maps directions.
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenModal('site_visit', 'Unlock Sales Gallery Address & Map')}
                    className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#B08D57] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#987542] cursor-pointer"
                  >
                    <MapPin className="h-4 w-4" />
                    Unlock Exact Location &amp; Map
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Nearby Facilities Tabs */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6A32]">
              Strategic Neighbourhood
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1C1B19] sm:text-4xl">
              Key Highlights &amp; Nearby Facilities
            </h2>

            <div className="mt-6 flex flex-wrap gap-2">
              {LOCATION_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveTab(cat.id)}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${cat.id === activeTab
                      ? 'border-[#1C1B19] bg-[#1C1B19] text-white'
                      : 'border-[#DCD4C6] bg-white text-[#4A4640] hover:border-[#B08D57]'
                    }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="mt-5 divide-y divide-[#E7E1D6] rounded-2xl border border-[#E7E1D6] bg-white">
              {currentCat.items.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between px-5 py-3.5 text-sm"
                >
                  <span className="font-medium text-[#1C1B19]">{item.name}</span>
                  <span className="rounded-full bg-[#FAF8F4] px-3 py-1 text-xs font-semibold text-[#8C6A32] border border-[#E7E1D6]">
                    {item.distance}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => onOpenModal('site_visit', 'Schedule a Site Visit')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#B08D57] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#8C6A32] cursor-pointer"
              >
                <CalendarCheck className="h-4 w-4" />
                Schedule a Site Visit
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* VASAI EAST + FAQ */}
      <section id="faq" className="border-t border-[#E7E1D6] bg-white py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-12">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6A32]">
              Growth Corridor
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold leading-[1.12] text-[#1C1B19] sm:text-4xl">
              Techton Akhand at Vasai East
            </h2>
            <p className="mt-4 text-sm text-[#4A4640] leading-relaxed sm:text-base">
              With 8+ upcoming infrastructures, Vasai East is on the brink of rapid growth. Offering
              world-class schools, colleges, healthcare, and seamless connectivity, it stands as a
              prime destination—perfect for both living and smart investment.
            </p>
          </div>

          {/* 3-Pillar Vasai East Growth Strip */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-[#E7E1D6] bg-[#FAF8F4] p-5">
              <Train className="h-5 w-5 text-[#B08D57]" />
              <h3 className="mt-2.5 font-sans text-base font-bold text-[#1C1B19]">Metro &amp; Rail Hub</h3>
              <p className="mt-1.5 text-sm text-[#5A554E] leading-relaxed">
                Vasai Station (4 Km), Dahisar–Mira Bhayandar Metro extension &amp; Virar–Alibaug Corridor.
              </p>
            </div>
            <div className="rounded-xl border border-[#E7E1D6] bg-[#FAF8F4] p-5">
              <Landmark className="h-5 w-5 text-[#B08D57]" />
              <h3 className="mt-2.5 font-sans text-base font-bold text-[#1C1B19]">Social Ecosystem</h3>
              <p className="mt-1.5 text-sm text-[#5A554E] leading-relaxed">
                Thakur ICSE School (0.5 Km), Dreams Mall (1.8 Km) &amp; Indradhanush Hospital (2.5 Km).
              </p>
            </div>
            <div className="rounded-xl border border-[#E7E1D6] bg-[#FAF8F4] p-5">
              <TrendingUp className="h-5 w-5 text-[#B08D57]" />
              <h3 className="mt-2.5 font-sans text-base font-bold text-[#1C1B19]">High Appreciation</h3>
              <p className="mt-1.5 text-sm text-[#5A554E] leading-relaxed">
                Coastal Road, Bhayandar–Naigaon Sea Link &amp; Bullet Train driving long-term value.
              </p>
            </div>
          </div>

          <h3 className="mt-8 sm:mt-12 mb-4 sm:mb-5 font-serif text-xl sm:text-2xl font-bold text-[#1C1B19]">
            Frequently Asked Questions
          </h3>

          <div className="divide-y divide-[#E7E1D6] rounded-2xl border border-[#E7E1D6] bg-[#FAF8F4]">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium text-[#1C1B19] cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold">{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#B08D57] transition-transform ${isOpen ? 'rotate-180' : ''
                        }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-[#4A4640] leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Post-FAQ Conversion Strip */}
          <div className="mt-8 rounded-2xl border border-[#B08D57]/35 bg-[#1C1B19] p-6 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E5C896]">
                Speak With Our Vasai East Specialist
              </p>
              <h4 className="mt-1 font-serif text-2xl font-semibold">
                Ready for a Floor Plan Walkthrough or Best Offer?
              </h4>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <a
                href={PROJECT.phones[0].href}
                onClick={() => pushGtmEvent('call_click', { source: 'post_faq' })}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 px-4 py-2.5 text-xs font-semibold text-white hover:border-[#B08D57]"
              >
                <Phone className="h-3.5 w-3.5 text-[#B08D57]" /> Call Now
              </a>
              <a
                href={buildWhatsAppUrl('Hi, I have a question about Techton Akhand, Vasai East.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => pushGtmEvent('whatsapp_click', { source: 'post_faq' })}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E8E5A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#177248]"
              >
                <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
