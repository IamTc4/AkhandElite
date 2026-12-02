import { useState } from 'react';
import { Phone, MessageCircle, MapPin, X } from 'lucide-react';
import { PROJECT, RERA_CODES } from '../data/projectData';
import { buildWhatsAppUrl, pushGtmEvent } from '../utils/leadHandler';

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

      {/* FOOTER */}
      <footer className="border-t border-[#E7E1D6] bg-[#FAF8F4] pt-12 pb-20 md:pb-10 text-[#1C1B19]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <img
            src="./assets/logos/v_logo.png"
            alt="Techton Akhand"
            width={260}
            height={180}
            loading="lazy"
            className="mx-auto h-36 w-auto object-contain"
          />

          <p className="mt-4 font-serif text-2xl font-semibold text-[#1C1B19]">
            {PROJECT.developer}
          </p>

          <div className="mx-auto mt-3 max-w-xl space-y-2 text-sm text-[#4A4640]">
            <p className="flex items-start justify-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-[#B08D57] mt-1" />
              {unlockedLead ? (
                <span>Sales Gallery: {PROJECT.salesGalleryAddress}</span>
              ) : (
                <span>
                  Vasai East, Maharashtra ·{' '}
                  <button
                    type="button"
                    onClick={() => onOpenModal && onOpenModal('site_visit', 'Unlock Sales Gallery Address')}
                    className="font-semibold text-[#8C6A32] underline underline-offset-2 hover:text-[#1C1B19] cursor-pointer"
                  >
                    Unlock Exact Sales Gallery Address
                  </button>
                </span>
              )}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-1">
              {PROJECT.phones.map((p) => (
                <a
                  key={p.display}
                  href={p.href}
                  onClick={() => pushGtmEvent('call_click', { source: 'footer' })}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#1C1B19] hover:text-[#8C6A32]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#B08D57]" />
                  {p.display}
                </a>
              ))}
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => pushGtmEvent('whatsapp_click', { source: 'footer' })}
                className="inline-flex items-center gap-1.5 font-semibold text-[#1E8E5A] hover:underline"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp: {PROJECT.whatsappDisplay}
              </a>
            </div>
          </div>

          {/* MahaRERA QR Codes */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {RERA_CODES.map((rera) => (
              <div
                key={rera.number}
                className="rounded-xl border border-[#E7E1D6] bg-white p-3.5 text-center"
              >
                <img
                  src={rera.qr}
                  alt={`${rera.title} MahaRERA QR Code ${rera.number}`}
                  width={120}
                  height={120}
                  loading="lazy"
                  className="mx-auto h-28 w-28 object-contain"
                />
                <p className="mt-2 text-xs font-bold text-[#1C1B19]">{rera.title}</p>
                <p className="mt-0.5 text-xs font-medium tabular-nums text-[#6B655D]">{rera.number}</p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs text-[#5A554E]">
            For more details visit the MahaRERA website:{' '}
            <a
              href="https://maharera.mahaonline.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#8C6A32] underline"
            >
              https://maharera.mahaonline.gov.in
            </a>
          </p>

          <p className="mx-auto mt-4 max-w-4xl text-[11px] leading-relaxed text-[#787168]">
            Disclaimer: All prices, floor areas, specifications, and artistic impressions shown on
            this website are indicative and subject to change without prior notice as per MahaRERA
            guidelines. *T&amp;C Apply.
          </p>

          {/* Dedicated SEO Property Guides */}
          <nav
            aria-label="Property Guides"
            className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-[#5A554E]"
          >
            <a href="./1-bhk-flats-in-vasai-east.html" className="hover:text-[#8C6A32] underline underline-offset-4">
              1 BHK Flats in Vasai East
            </a>
            <a href="./2-bhk-flats-in-vasai-east.html" className="hover:text-[#8C6A32] underline underline-offset-4">
              2 BHK Flats in Vasai East
            </a>
            <a href="./vasai-east-property-guide.html" className="hover:text-[#8C6A32] underline underline-offset-4">
              Vasai East Investment Guide
            </a>
            <a href={PROJECT.brochureUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#8C6A32] underline underline-offset-4">
              Official Brochure PDF
            </a>
          </nav>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#E7E1D6] pt-6 text-xs text-[#6B655D]">
            <div>&copy; {new Date().getFullYear()} Techton Lifespaces. All rights reserved.</div>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-[#1C1B19] underline cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="hover:text-[#1C1B19] underline cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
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
                    Techton Lifespaces respects your privacy. Information submitted via enquiry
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
