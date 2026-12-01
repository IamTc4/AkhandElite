import { CheckCircle2, Download, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PROJECT } from '../data/projectData';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  pushGtmEvent,
  triggerBrochureDownload,
} from '../utils/leadHandler';

export default function LeadSuccessCard({ lead, onReset, compact = false }) {
  const waText = [
    `Hi, I'm ${lead?.name || 'interested in Techton Akhand'}.`,
    lead?.configuration ? `Looking for: ${lead.configuration}.` : '',
    lead?.visitDate ? `Preferred Site Visit: ${lead.visitDate} (${lead.visitTime || 'Flexible'}).` : '',
    lead?.mobile ? `Mobile: ${lead.mobile}.` : '',
    'Please share the cost sheet, floor plans & sales gallery details.',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={`rounded-xl border border-[#B08D57]/40 bg-[#FAF8F4] text-[#1C1B19] ${
        compact ? 'p-4' : 'p-6'
      }`}
    >
      <div className="flex items-start gap-3">
        <CheckCircle2 className="h-6 w-6 shrink-0 text-[#1E8E5A] mt-0.5" />
        <div>
          <h4 className="font-serif text-xl font-semibold text-[#1C1B19]">
            Thank you{lead?.name ? `, ${lead.name}` : ''}! Your Details Are Unlocked
          </h4>
          <p className="mt-1 text-xs text-[#5A554E]">
            {lead?.emailSent
              ? 'Your enquiry has been sent directly to our sales desk. Here are the Sales Gallery details, brochure, and WhatsApp support.'
              : 'Your Sales Gallery details and brochure are unlocked below. Tap WhatsApp or Send via Email App to connect immediately.'}
          </p>
        </div>
      </div>

      {/* Sales Gallery Address & Direct Contacts (Requirement #3: Visible after submit) */}
      <div className="mt-4 space-y-2.5 rounded-lg border border-[#E7E1D6] bg-white p-3.5 text-xs">
        <div className="flex items-start gap-2.5">
          <MapPin className="h-4 w-4 shrink-0 text-[#B08D57] mt-0.5" />
          <div>
            <span className="font-semibold text-[#1C1B19]">Sales Gallery Address:</span>
            <p className="mt-0.5 text-[#4A4640] leading-relaxed">{PROJECT.salesGalleryAddress}</p>
            <a
              href={PROJECT.mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block font-semibold text-[#8C6A32] underline underline-offset-2 hover:text-[#1C1B19]"
            >
              Open in Google Maps &rarr;
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[#F0EBE1] pt-2.5">
          <span className="flex items-center gap-1.5 font-semibold text-[#1C1B19]">
            <Phone className="h-3.5 w-3.5 text-[#B08D57]" /> Call Desk:
          </span>
          {PROJECT.phones.map((p) => (
            <a
              key={p.display}
              href={p.href}
              onClick={() => pushGtmEvent('call_click', { phone: p.display })}
              className="font-medium text-[#1C1B19] hover:text-[#8C6A32]"
            >
              {p.display}
            </a>
          ))}
        </div>
      </div>

      {/* Primary Action Buttons */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <a
          href={buildWhatsAppUrl(waText)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => pushGtmEvent('whatsapp_click', { source: 'post_submit', number: PROJECT.whatsappNumber })}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1E8E5A] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#177248]"
        >
          <MessageCircle className="h-4 w-4" />
          Connect on WhatsApp ({PROJECT.whatsappDisplay})
        </a>

        <button
          type="button"
          onClick={triggerBrochureDownload}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1C1B19] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#33312D] cursor-pointer"
        >
          <Download className="h-4 w-4 text-[#B08D57]" />
          Download Brochure (PDF)
        </button>
      </div>

      <a
        href={buildMailtoUrl(lead)}
        onClick={() => pushGtmEvent('email_click', { source: 'post_submit' })}
        className="mt-2.5 w-full inline-flex items-center justify-center gap-2 rounded-lg border border-[#DCD4C6] bg-white px-4 py-2 text-xs font-semibold text-[#1C1B19] transition hover:border-[#B08D57]"
      >
        <Mail className="h-3.5 w-3.5 text-[#B08D57]" />
        Send via Email App ({PROJECT.leadEmail})
      </a>

      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="mt-3 text-[11px] font-medium text-[#6B655D] underline underline-offset-2 hover:text-[#1C1B19] cursor-pointer"
        >
          Submit another enquiry
        </button>
      )}
    </div>
  );
}
