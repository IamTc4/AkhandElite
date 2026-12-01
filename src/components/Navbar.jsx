import { useState } from 'react';
import { Menu, X, Phone, MessageCircle, FileDown } from 'lucide-react';
import { PROJECT } from '../data/projectData';
import { buildWhatsAppUrl, pushGtmEvent } from '../utils/leadHandler';

const NAV_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Configurations', href: '#config' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'EMI & Visit', href: '#visit' },
  { label: 'Location', href: '#location' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar({ onOpenModal }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7E1D6]/80 bg-[#FAF8F4]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8 lg:px-12">
        <a href="#home" className="flex items-center">
          <img
            src="./assets/logos/h_logo.png"
            alt="Techton Akhand"
            width={160}
            height={44}
            className="h-10 sm:h-11 w-auto object-contain"
          />
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] font-semibold tracking-[0.04em] text-[#3B3833] transition hover:text-[#B08D57]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5">
          <a
            href={PROJECT.phones[0].href}
            onClick={() => pushGtmEvent('call_click', { source: 'navbar' })}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCD4C6] px-3 py-2 text-xs font-semibold text-[#1C1B19] transition hover:border-[#B08D57]"
          >
            <Phone className="h-3.5 w-3.5 text-[#B08D57]" />
            {PROJECT.phones[0].display}
          </a>

          <a
            href={buildWhatsAppUrl('Hi, I would like to know more about Techton Akhand, Vasai East.')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => pushGtmEvent('whatsapp_click', { source: 'navbar' })}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E8E5A] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#177248]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp
          </a>

          <button
            type="button"
            onClick={() => onOpenModal('brochure', 'Download Brochure')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1C1B19] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#B08D57] cursor-pointer"
          >
            <FileDown className="h-3.5 w-3.5 text-[#B08D57]" />
            Get Brochure
          </button>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="lg:hidden rounded-lg border border-[#DCD4C6] p-2 text-[#1C1B19]"
          aria-label="Toggle Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-[#E7E1D6] bg-[#FAF8F4] px-4 py-4 space-y-3">
          <div className="flex flex-col space-y-2.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-[#1C1B19] py-1"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="pt-2 border-t border-[#E7E1D6] flex gap-2">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenModal('brochure', 'Download Brochure');
              }}
              className="flex-1 rounded-lg bg-[#1C1B19] py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
            >
              Get Brochure
            </button>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1E8E5A] py-2.5 text-xs font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
