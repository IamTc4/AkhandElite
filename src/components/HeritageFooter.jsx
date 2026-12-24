import { useState } from 'react';
import { Phone, MessageCircle, MapPin, Clock, FileDown, CalendarCheck, X } from 'lucide-react';
import { PROJECT, RERA_CODES } from '../data/projectData';
import { buildWhatsAppUrl, pushGtmEvent, triggerBrochureDownload } from '../utils/leadHandler';

const QUICK_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Sizes & Pricing', href: '#config' },
  { label: 'Walkthrough & Renders', href: '#renders' },
  { label: '33+ Amenities', href: '#amenities' },
  { label: 'Location & FAQ', href: '#location' },
];

const GUIDE_LINKS = [
  { label: '1 BHK Flats in Vasai East', href: './1-bhk-flats-in-vasai-east.html' },
  { label: '2 BHK Flats in Vasai East', href: './2-bhk-flats-in-vasai-east.html' },
  { label: 'Vasai East Investment Guide', href: './vasai-east-property-guide.html' },
  { label: 'Digital Partner Blog (DeveloperBee)', href: './developerbee-real-estate-digital-partner.html' },
  { label: 'Home Loan EMI Calculator', href: '#emi' },
];

export default function HeritageFooter({ unlockedLead, onOpenModal }) {
  const [legalModal, setLegalModal] = useState(null); // 'privacy' | 'terms' | null
  const [cookieDismissed, setCookieDismissed] = useState(() => {
    try {
      return localStorage.getItem('akhand_cookie_ok') === '1';
    } catch {
      return false;
    }
  });

  function acceptCookies() {
    try {
      localStorage.setItem('akhand_cookie_ok', '1');
    } catch {
      // ignore
    }
    setCookieDismissed(true);
  }

  return (
    <>
      {/* HERITAGE BANNER (Since 1974) */}
      <section className="relative overflow-hidden bg-[#1C1B19] py-12 sm:py-20 text-white">
        <img
          src="./assets/heritage/heritage-bg.jpg"
          alt="Techton Lifespaces Legacy Since 1974"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5C896]">
            50+ Years of Engineering Trust
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold leading-[1.12] sm:text-4xl">
            Stronger Structures. Safer Tomorrow Since 1974.
          </h2>
          <p className="mt-5 text-base text-white/85 leading-relaxed">
            At Techton (earlier United Engineers), we&apos;ve been helping India build, restore, and
            protect its structures for over 50 years. Starting from Mumbai, we have proudly worked
            with both public and private organizations, ensuring that every project stands strong
            today—and for years to come.
          </p>
          <p className="mt-3 text-sm text-[#E5C896]">
            At Techton, we believe every structure deserves to be safe, strong, and lasting—and
            we&apos;re here to make that happen.
          </p>
        </div>
      </section>

      {/* FOOTER (Bombay Sites Architectural Multi-Column Layout) */}
      <footer className="border-t border-white/10 bg-[#131210] pt-14 pb-24 md:pb-8 text-white/80">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          {/* 4-Column Footer Grid */}
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 pb-10">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <a href="#home" className="inline-block">
                <img
                  src="./assets/logos/h_logo.png"
                  alt="Techton Akhand"
                  width={200}
                  height={56}
                  loading="lazy"
                  className="h-12 w-auto object-contain brightness-110"
                />
              </a>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
                {PROJECT.codename} by <strong className="text-white/90">{PROJECT.developer}</strong> ({PROJECT.legacyNote}) — 3 G+33 sky-rise towers in Vasai East featuring Vastu-compliant 1 &amp; 2 BHK homes, 1.5 Acre podium &amp; plaza, and 33+ lifestyle amenities.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenModal && onOpenModal('site_visit', 'Book a Guided Site Visit')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#B08D57] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#997843] cursor-pointer"
                >
                  <CalendarCheck className="h-3.5 w-3.5" />
                  Book Site Visit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (unlockedLead) {
                      triggerBrochureDownload();
                    } else if (onOpenModal) {
                      onOpenModal('brochure', 'Download Project Brochure');
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-white/90 transition hover:border-[#B08D57]/60 hover:text-[#E5C896] cursor-pointer"
                >
                  <FileDown className="h-3.5 w-3.5 text-[#E5C896]" />
                  Brochure PDF
                </button>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h4 className="relative pb-3 text-sm font-bold uppercase tracking-wider text-white">
                Quick Links
                <span className="absolute bottom-0 left-0 h-0.5 w-8 bg-[#B08D57]" />
              </h4>
              <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:block sm:space-y-2.5">
                {QUICK_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-sm text-white/60 transition hover:pl-1 hover:text-[#E5C896]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Residences & Guides */}
            <div className="lg:col-span-3">
              <h4 className="relative pb-3 text-sm font-bold uppercase tracking-wider text-white">
                Residences &amp; Guides
                <span className="absolute bottom-0 left-0 h-0.5 w-8 bg-[#B08D57]" />
              </h4>
              <ul className="mt-4 grid grid-cols-1 gap-2.5">
                {GUIDE_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-sm text-white/60 transition hover:pl-1 hover:text-[#E5C896]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={PROJECT.brochureUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/60 transition hover:pl-1 hover:text-[#E5C896]"
                  >
                    Official Brochure PDF
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Us */}
            <div className="lg:col-span-3">
              <h4 className="relative pb-3 text-sm font-bold uppercase tracking-wider text-white">
                Contact Us
                <span className="absolute bottom-0 left-0 h-0.5 w-8 bg-[#B08D57]" />
              </h4>
              <ul className="mt-4 space-y-3 text-sm text-white/65">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B08D57]" />
                  {unlockedLead ? (
                    <span className="leading-relaxed text-white/85">
                      Sales Gallery: {PROJECT.salesGalleryAddress}
                    </span>
                  ) : (
                    <span className="leading-relaxed">
                      Vasai East, Maharashtra ·{' '}
                      <button
                        type="button"
                        onClick={() => onOpenModal && onOpenModal('site_visit', 'Unlock Sales Gallery Address')}
                        className="font-semibold text-[#E5C896] underline underline-offset-2 hover:text-white cursor-pointer"
                      >
                        Unlock Exact Sales Gallery Address
                      </button>
                    </span>
                  )}
                </li>
                {PROJECT.phones.map((p) => (
                  <li key={p.display}>
                    <a
                      href={p.href}
                      onClick={() => pushGtmEvent('call_click', { source: 'footer' })}
                      className="inline-flex items-center gap-2.5 font-semibold text-white/85 transition hover:text-[#E5C896]"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-[#B08D57]" />
                      {p.display} (Sales Desk)
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => pushGtmEvent('whatsapp_click', { source: 'footer' })}
                    className="inline-flex items-center gap-2.5 font-semibold text-[#25D366] transition hover:underline"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    WhatsApp: {PROJECT.whatsappDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5 text-xs text-white/55">
                  <Clock className="h-4 w-4 shrink-0 text-[#B08D57]" />
                  Mon – Sun: 10:00 AM – 7:00 PM
                </li>
              </ul>
            </div>
          </div>

          {/* MahaRERA QR Strip */}
          <div className="border-t border-white/10 py-8">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {RERA_CODES.map((rera) => (
                <div
                  key={rera.number}
                  className="flex flex-col sm:flex-row items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3 text-center sm:text-left"
                >
                  <div className="shrink-0 rounded-lg bg-white p-1.5">
                    <img
                      src={rera.qr}
                      alt={`${rera.title} MahaRERA QR Code ${rera.number}`}
                      width={64}
                      height={64}
                      loading="lazy"
                      className="h-14 w-14 object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white">{rera.title}</p>
                    <p className="mt-0.5 text-[11px] font-medium tabular-nums text-[#E5C896]">
                      {rera.number}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[11px] leading-relaxed text-white/45">
              <p>
                MahaRERA Portal:{' '}
                <a
                  href="https://maharera.mahaonline.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#E5C896] underline underline-offset-2 hover:text-white"
                >
                  https://maharera.mahaonline.gov.in
                </a>
              </p>
              <p>
                Disclaimer: Prices, floor areas &amp; artistic impressions are indicative as per MahaRERA guidelines. *T&amp;C Apply.
              </p>
            </div>
          </div>

          {/* Footer Bottom (Bombay Sites Copyright Left vs DeveloperBee Credit Right) */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-6">
            <div className="flex flex-col gap-1.5 text-left">
              <span className="text-xs sm:text-sm text-white/60">
                &copy; {new Date().getFullYear()}{' '}
                <a
                  href="https://bombaysites.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#E5C896] hover:text-white underline underline-offset-2"
                >
                  Bombay Sites
                </a>
                . All Rights Reserved.
              </span>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] sm:text-xs text-white/45">
                <span>MahaRERA Registered | Legacy Since 1974</span>
                <span>·</span>
                <button
                  type="button"
                  onClick={() => setLegalModal('privacy')}
                  className="hover:text-[#E5C896] underline cursor-pointer"
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => setLegalModal('terms')}
                  className="hover:text-[#E5C896] underline cursor-pointer"
                >
                  Terms &amp; Conditions
                </button>
              </div>
            </div>

            <div className="ml-auto flex items-center">
              <a
                href="https://developerbee.online/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 transition hover:border-[#B08D57]/40 hover:bg-white/[0.06]"
              >
                <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-white/50 transition group-hover:text-[#E5C896]">
                  Designed &amp; Developed by
                </span>
                <img
                  src="./assets/logos/design.jpeg"
                  alt="DeveloperBee"
                  width={32}
                  height={32}
                  loading="lazy"
                  className="h-8 w-auto rounded transition duration-300 group-hover:scale-105"
                />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Legal Modal */}
      {legalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="relative w-full max-w-lg rounded-2xl bg-white p-6 text-[#1C1B19] shadow-2xl">
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              aria-label="Close"
              className="absolute right-4 top-4 rounded-full p-1.5 text-[#6B655D] hover:bg-[#FAF8F4] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="font-serif text-2xl font-semibold">
              {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
            </h3>
            <div className="mt-3 space-y-2.5 text-xs text-[#4A4640] leading-relaxed">
              {legalModal === 'privacy' ? (
                <>
                  <p>
                    Bombay Sites &amp; Techton Lifespaces respect your privacy. Information submitted via enquiry
                    forms (name, mobile number, email, and configuration preference) is used solely
                    to share project brochures, pricing, and schedule site visits for Techton Akhand.
                  </p>
                  <p>
                    We do not sell or rent your personal contact details to third-party marketers.
                    You may opt out of communications at any time by contacting +91 81800 29929.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    This website provides general information about Techton Akhand (MahaRERA
                    registrations P99000079420, P99000053393, P99000054814, P99000054800).
                  </p>
                  <p>
                    Images, layouts, and starting prices (1 BHK from ₹39.99 Lacs*, 2 BHK from ₹62.99
                    Lacs*) are for reference and subject to unit availability, statutory taxes, and
                    agreement for sale terms.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Cookie Consent Banner */}
      {!cookieDismissed && (
        <div className="fixed bottom-16 md:bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-md z-40 rounded-xl border border-[#E7E1D6] bg-white p-4 shadow-xl">
          <p className="text-xs text-[#4A4640] leading-relaxed">
            We use essential cookies and analytics (GTM) to improve your experience on Techton Akhand.
          </p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={acceptCookies}
              className="rounded-lg bg-[#1C1B19] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#B08D57] cursor-pointer"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="rounded-lg border border-[#DCD4C6] px-3 py-1.5 text-xs font-medium text-[#4A4640] cursor-pointer"
            >
              Privacy Policy
            </button>
          </div>
        </div>
      )}
    </>
  );
}
