import { useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import LeadSuccessCard from './LeadSuccessCard';
import {
  buildWhatsAppUrl,
  normalizeIndianMobile,
  pushGtmEvent,
  submitLead,
} from '../utils/leadHandler';

export default function LeadForm({
  source = 'hero_form',
  defaultConfig = '1 BHK (440–501 sq.ft.)',
  showSiteVisitFields = false,
  submitLabel = 'Get Floor Plans & Brochure',
  compact = false,
  dark = false,
  unlockedLead = null,
  onLeadUnlocked,
  onResetLead,
}) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [configuration, setConfiguration] = useState(defaultConfig);
  const [visitDate, setVisitDate] = useState('');
  const [visitTime, setVisitTime] = useState('11:00 AM');
  const [consent, setConsent] = useState(true);
  const [honeypot, setHoneypot] = useState('');

  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [localLead, setLocalLead] = useState(null);

  const activeLead = localLead || unlockedLead;

  if (activeLead) {
    return (
      <LeadSuccessCard
        lead={activeLead}
        compact={compact}
        onReset={() => {
          setLocalLead(null);
          if (onResetLead) onResetLead();
        }}
      />
    );
  }

  function validate() {
    if (honeypot) return false; // Silent spam trap
    if (!name.trim() || name.trim().length < 2) {
      setError('Please enter your full name.');
      return false;
    }
    const cleanMobile = normalizeIndianMobile(mobile);
    if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return false;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return false;
    }
    if (!consent) {
      setError('Please accept the consent checkbox to proceed.');
      return false;
    }
    setError('');
    return true;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    const payload = {
      name: name.trim(),
      mobile: normalizeIndianMobile(mobile),
      email: email.trim(),
      configuration,
      visitDate: showSiteVisitFields ? visitDate : '',
      visitTime: showSiteVisitFields ? visitTime : '',
      source,
    };

    const result = await submitLead(payload);
    const enrichedLead = { ...payload, emailSent: Boolean(result?.emailSent) };
    setSubmitting(false);
    setLocalLead(enrichedLead);
    if (onLeadUnlocked) onLeadUnlocked(enrichedLead);
  }

  const inputCls = dark
    ? 'w-full rounded-lg border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/60 focus:border-[#B08D57] focus:outline-none'
    : 'w-full rounded-lg border border-[#DCD4C6] bg-white px-3.5 py-2.5 text-sm text-[#1C1B19] placeholder:text-[#8A8378] focus:border-[#B08D57] focus:outline-none';

  return (
    <form onSubmit={handleSubmit} className="space-y-3" noValidate>
      {/* Spam honeypot — hidden from real users */}
      <input
        type="text"
        name="website_url"
        tabIndex={-1}
        autoComplete="off"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />

      <div className={compact ? 'grid grid-cols-1 gap-2.5' : 'grid grid-cols-1 sm:grid-cols-2 gap-3'}>
        <input
          type="text"
          placeholder="Full Name *"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputCls}
          required
        />
        <input
          type="tel"
          inputMode="numeric"
          maxLength={10}
          placeholder="10-Digit Mobile No. *"
          value={mobile}
          onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
          className={inputCls}
          required
        />
        <input
          type="email"
          placeholder="Email Address (Optional)"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputCls}
        />
        <select
          value={configuration}
          onChange={(e) => setConfiguration(e.target.value)}
          className={inputCls}
          aria-label="Preferred Configuration"
        >
          <option value="1 BHK (440–501 sq.ft.)" className="text-[#1C1B19]">
            1 BHK Residence (440–501 sq.ft. Carpet)
          </option>
          <option value="2 BHK (710–750 sq.ft.)" className="text-[#1C1B19]">
            2 BHK Residence (710–750 sq.ft. Carpet)
          </option>
          <option value="1 & 2 BHK Both" className="text-[#1C1B19]">
            Compare Both 1 &amp; 2 BHK Sizes
          </option>
        </select>
      </div>

      {showSiteVisitFields && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="date"
            value={visitDate}
            min={new Date().toISOString().split('T')[0]}
            onChange={(e) => setVisitDate(e.target.value)}
            className={inputCls}
            aria-label="Preferred Site Visit Date"
          />
          <select
            value={visitTime}
            onChange={(e) => setVisitTime(e.target.value)}
            className={inputCls}
            aria-label="Preferred Time Slot"
          >
            <option value="10:30 AM" className="text-[#1C1B19]">10:30 AM</option>
            <option value="12:00 PM" className="text-[#1C1B19]">12:00 PM</option>
            <option value="03:00 PM" className="text-[#1C1B19]">03:00 PM</option>
            <option value="05:00 PM" className="text-[#1C1B19]">05:00 PM</option>
          </select>
        </div>
      )}

      <label className="flex items-start gap-2 text-xs leading-snug cursor-pointer">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 accent-[#B08D57]"
        />
        <span className={dark ? 'text-white/75' : 'text-[#5A554E]'}>
          I authorize Techton Lifespaces to contact me via Call, SMS, Email, or WhatsApp
          regarding Techton Akhand.
        </span>
      </label>

      {error && <p className="text-xs font-medium text-red-500">{error}</p>}

      <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#B08D57] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#987542] disabled:opacity-60 cursor-pointer"
        >
          {submitting ? 'Sending Enquiry…' : submitLabel}
          <ArrowRight className="h-4 w-4" />
        </button>

        <a
          href={buildWhatsAppUrl(
            `Hi, I am interested in Techton Akhand (${configuration}). Please share details.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => pushGtmEvent('whatsapp_click', { source })}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#1E8E5A]/40 bg-[#1E8E5A]/10 px-4 py-3 text-xs font-semibold text-[#1E8E5A] transition hover:bg-[#1E8E5A] hover:text-white"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
      </div>

      <p className={`text-xs ${dark ? 'text-white/55' : 'text-[#787168]'}`}>
        🔒 Your details are safe. No spam, ever.
      </p>
    </form>
  );
}
