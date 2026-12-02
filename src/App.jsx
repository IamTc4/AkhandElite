import { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import OverviewHighlights from './components/OverviewHighlights';
import ConfigurationsSection from './components/ConfigurationsSection';
import RendersGallerySection from './components/RendersGallerySection';
import AmenitiesSection from './components/AmenitiesSection';
import EmiVisitSection from './components/EmiVisitSection';
import TestimonialsSection from './components/TestimonialsSection';
import LocationFaqSection from './components/LocationFaqSection';
import HeritageFooter from './components/HeritageFooter';
import { EnquiryModal, StickyBars } from './components/StickyBars';
import { PROJECT } from './data/projectData';
import { buildWhatsAppUrl, triggerBrochureDownload } from './utils/leadHandler';
import { MapPin, Download, MessageCircle } from 'lucide-react';

const INITIAL_POPUP_DELAY_MS = 12000;
const REPEAT_POPUP_DELAY_MS = 20000;
const TYPING_RETRY_DELAY_MS = 5000;

export default function App() {
  const [modalState, setModalState] = useState(null);
  const hasTriggeredOnce = useRef(false);
  const [unlockedLead, setUnlockedLead] = useState(() => {
    try {
      const saved = sessionStorage.getItem('akhand_unlocked_lead');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  function handleLeadUnlocked(lead) {
    setUnlockedLead(lead);
    try {
      sessionStorage.setItem('akhand_unlocked_lead', JSON.stringify(lead));
    } catch {
      // ignore storage errors
    }
  }

  function handleResetLead() {
    setUnlockedLead(null);
    try {
      sessionStorage.removeItem('akhand_unlocked_lead');
    } catch {
      // ignore storage errors
    }
  }

  function openModal(source, title, defaultConfig) {
    setModalState({ source, title, defaultConfig });
  }

  // Continuously trigger the lead enquiry modal until a lead is submitted
  useEffect(() => {
    if (unlockedLead || modalState) return;

    const delay = hasTriggeredOnce.current ? REPEAT_POPUP_DELAY_MS : INITIAL_POPUP_DELAY_MS;
    let timerId;

    const schedulePopup = (waitMs) => {
      timerId = window.setTimeout(() => {
        const activeTag = document.activeElement?.tagName;
        const isTyping =
          activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT';

        if (isTyping) {
          schedulePopup(TYPING_RETRY_DELAY_MS);
          return;
        }

        hasTriggeredOnce.current = true;
        setModalState({
          source: 'auto_popup',
          title: 'Get Floor Plans & Project Brochure',
        });
      }, waitMs);
    };

    schedulePopup(delay);
    return () => window.clearTimeout(timerId);
  }, [modalState, unlockedLead]);

  // Close EnquiryModal on Escape key
  useEffect(() => {
    if (!modalState) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setModalState(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalState]);

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#1C1B19]">
      <Navbar onOpenModal={openModal} />

      {/* Persistent Unlocked Access Strip once any form is submitted */}
      {unlockedLead && (
        <div className="border-b border-[#B08D57]/40 bg-[#1C1B19] text-white px-4 py-2.5 text-xs">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#B08D57]" />
              <span>
                <strong className="text-[#E5C896]">Sales Gallery Unlocked:</strong>{' '}
                {PROJECT.salesGalleryAddress}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={triggerBrochureDownload}
                className="inline-flex items-center gap-1 font-semibold text-[#E5C896] hover:underline cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" /> Brochure PDF
              </button>
              <a
                href={buildWhatsAppUrl(
                  `Hi, I'm ${unlockedLead.name || 'interested'}. Connecting from the Techton Akhand website.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded bg-[#1E8E5A] px-2.5 py-1 font-semibold text-white hover:bg-[#177248]"
              >
                <MessageCircle className="h-3.5 w-3.5" /> WhatsApp {PROJECT.whatsappDisplay}
              </a>
            </div>
          </div>
        </div>
      )}

      <main>
        <HeroSection
          onOpenModal={openModal}
          unlockedLead={unlockedLead}
          onLeadUnlocked={handleLeadUnlocked}
          onResetLead={handleResetLead}
        />
        <OverviewHighlights onOpenModal={openModal} />
        <ConfigurationsSection onOpenModal={openModal} />
        <RendersGallerySection onOpenModal={openModal} />
        <AmenitiesSection onOpenModal={openModal} />
        <EmiVisitSection
          unlockedLead={unlockedLead}
          onLeadUnlocked={handleLeadUnlocked}
          onResetLead={handleResetLead}
        />
        <TestimonialsSection onOpenModal={openModal} />
        <LocationFaqSection onOpenModal={openModal} />
      </main>

      <HeritageFooter />
      <StickyBars onOpenModal={openModal} />
      <EnquiryModal
        modalState={modalState}
        onClose={() => setModalState(null)}
        unlockedLead={unlockedLead}
        onLeadUnlocked={handleLeadUnlocked}
        onResetLead={handleResetLead}
      />
    </div>
  );
}
