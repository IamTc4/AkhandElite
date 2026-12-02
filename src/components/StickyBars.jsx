import { Phone, MessageCircle, FileText, X } from 'lucide-react';
import { PROJECT } from '../data/projectData';
import { buildWhatsAppUrl, pushGtmEvent } from '../utils/leadHandler';
import LeadForm from './LeadForm';

export function StickyBars({ onOpenModal }) {
  return (
    <>
      {/* Mobile Sticky Action Bar: Call | WhatsApp (8180029929) | Enquire */}
      <div className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-3 border-t border-[#E7E1D6] bg-[#1C1B19] text-white md:hidden">
        <a
          href={PROJECT.phones[0].href}
          onClick={() => pushGtmEvent('call_click', { source: 'mobile_sticky' })}
          className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-semibold border-r border-white/15"
        >
          <Phone className="h-4 w-4 text-[#B08D57]" />
          Call
        </a>

        <a
          href={buildWhatsAppUrl('Hi, I am interested in Techton Akhand, Vasai East.')}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => pushGtmEvent('whatsapp_click', { source: 'mobile_sticky' })}
          className="flex items-center justify-center gap-1.5 bg-[#1E8E5A] py-3.5 text-xs font-semibold"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>

        <button
          type="button"
          onClick={() => onOpenModal('mobile_enquire', 'Enquire & Unlock Brochure')}
          className="flex items-center justify-center gap-1.5 bg-[#B08D57] py-3.5 text-xs font-semibold text-white cursor-pointer"
        >
          <FileText className="h-4 w-4" />
          Enquire
        </button>
      </div>

      {/* Desktop Floating WhatsApp & Enquire */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3">
        <a
          href={buildWhatsAppUrl('Hi, I would like to know more about Techton Akhand, Vasai East.')}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => pushGtmEvent('whatsapp_click', { source: 'desktop_float' })}
          aria-label="Chat on WhatsApp"
          className="inline-flex items-center gap-2 rounded-full bg-[#1E8E5A] px-4 py-3 text-xs font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-[#177248]"
        >
          <MessageCircle className="h-5 w-5" />
          <span>WhatsApp {PROJECT.whatsappDisplay}</span>
        </a>

        <button
          type="button"
          onClick={() => onOpenModal('desktop_float', 'Enquire Now')}
          className="rounded-full bg-[#1C1B19] border border-[#B08D57]/60 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-lg transition hover:bg-[#B08D57] cursor-pointer"
        >
          Enquire Now
        </button>
      </div>
    </>
  );
}

export function EnquiryModal({ modalState, onClose, unlockedLead, onLeadUnlocked, onResetLead }) {
  if (!modalState) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-2xl border border-[#E7E1D6] bg-white p-6 sm:p-7 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-full p-1.5 text-[#6B655D] hover:bg-[#FAF8F4] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8C6A32]">
          Techton Akhand · Vasai East
        </p>
        <h3 id="modalTitle" className="mt-1 font-serif text-3xl font-semibold text-[#1C1B19]">
          {modalState.title}
        </h3>
        <p className="mt-1.5 mb-5 text-sm text-[#5A554E]">
          Submit to immediately unlock the Sales Gallery address, Brochure PDF &amp; WhatsApp desk.
        </p>

        <LeadForm
          source={modalState.source}
          defaultConfig={modalState.defaultConfig || '1 BHK (440–501 sq.ft.)'}
          showSiteVisitFields={modalState.source === 'site_visit'}
          submitLabel={modalState.title}
          unlockedLead={unlockedLead}
          onLeadUnlocked={onLeadUnlocked}
          onResetLead={onResetLead}
        />
      </div>
    </div>
  );
}
