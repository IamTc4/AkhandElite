import { PROJECT } from '../data/projectData';

export function pushGtmEvent(event, payload = {}) {
  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...payload });

    if (typeof window.fbq === 'function') {
      if (event === 'form_submit') {
        window.fbq('track', 'Lead', {
          content_name: payload.configuration || PROJECT.name,
          content_category: payload.lead_source || 'website',
        });
      } else if (event === 'site_visit_booked') {
        window.fbq('track', 'Schedule', {
          content_name: 'Site Visit',
          visit_date: payload.visit_date || '',
          visit_time: payload.visit_time || '',
        });
      } else if (event === 'whatsapp_click') {
        window.fbq('track', 'Contact', {
          content_name: 'WhatsApp',
          source: payload.source || 'website',
        });
      } else if (event === 'call_click') {
        window.fbq('track', 'Contact', {
          content_name: 'Phone Call',
          source: payload.source || 'website',
        });
      } else if (event === 'brochure_download') {
        window.fbq('track', 'ViewContent', {
          content_name: 'Brochure PDF',
          content_type: 'brochure',
        });
      } else if (event === 'site_video_play') {
        window.fbq('trackCustom', 'SiteVideoPlay', {
          source: payload.source || 'website',
        });
      }
    }
  }
}

export function normalizeIndianMobile(value) {
  const digits = String(value || '').replace(/\D/g, '');
  if (digits.length <= 10) return digits;
  return digits.slice(-10);
}

export function buildWhatsAppUrl(customMessage) {
  const text =
    customMessage ||
    'Hi, I am interested in Techton Akhand, Vasai East. Please share floor plans, unit sizes, and availability.';
  return `https://wa.me/${PROJECT.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function buildMailtoUrl(lead) {
  const to = PROJECT.leadEmail || 'bombaysites@gmail.com';
  const subject = `Enquiry — ${lead?.configuration || 'Techton Akhand'} | ${lead?.name || 'Website Visitor'}`;
  const body = [
    'Hi Techton Akhand Team,',
    '',
    `Name: ${lead?.name || ''}`,
    `Mobile: ${lead?.mobile ? `+91 ${lead.mobile}` : ''}`,
    lead?.email ? `Email: ${lead.email}` : null,
    `Interested in: ${lead?.configuration || 'Techton Akhand'}`,
    lead?.visitDate ? `Preferred Visit: ${lead.visitDate} (${lead.visitTime || 'Flexible'})` : null,
    '',
    'Please share the brochure, floor plans, and availability.',
  ]
    .filter((line) => line !== null)
    .join('\n');

  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function triggerBrochureDownload() {
  pushGtmEvent('brochure_download', { project: PROJECT.name });
  const a = document.createElement('a');
  a.href = PROJECT.brochureUrl;
  a.download = 'Techton_Akhand_Brochure.pdf';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

/**
 * Send every enquiry to bombaysites@gmail.com using the first working channel:
 *  1. First-party Cloudflare Function (./api/send_lead) backed by Resend — zero DNS blocking
 *  2. Google Apps Script Web App (VITE_GOOGLE_SCRIPT_URL) — 100% free & unlimited
 *  3. Web3Forms (VITE_WEB3FORMS_KEY) — free 250/month, works on localhost & production
 *  4. Formspree (VITE_FORMSPREE_URL) — free 50/month
 *  5. First-party PHP (/api/send_lead.php) — only when VITE_ENABLE_PHP_MAILER=true (Apache/cPanel)
 *  6. FormSubmit AJAX fallback (active on live domain)
 */
export async function submitLead(payload) {
  const googleScriptUrl = (import.meta.env.VITE_GOOGLE_SCRIPT_URL || '').trim();
  const web3Key = (import.meta.env.VITE_WEB3FORMS_KEY || '').trim();
  const hasRealWeb3Key = Boolean(web3Key && web3Key !== 'your_web3forms_access_key_here');
  const formspreeUrl = (import.meta.env.VITE_FORMSPREE_URL || '').trim();
  const enablePhpMailer = import.meta.env.VITE_ENABLE_PHP_MAILER === 'true';
  const targetEmail = (import.meta.env.VITE_LEAD_EMAIL || PROJECT.leadEmail || 'bombaysites@gmail.com').trim();

  pushGtmEvent('form_submit', {
    lead_source: payload.source || 'website',
    configuration: payload.configuration || 'unspecified',
  });

  if (payload.visitDate) {
    pushGtmEvent('site_visit_booked', {
      visit_date: payload.visitDate,
      visit_time: payload.visitTime || '',
    });
  }

  const subject = `New Enquiry — ${payload.configuration || 'Techton Akhand'} | ${payload.name}`;
  const submittedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

  // --- 1. First-party Cloudflare Function (/api/send_lead via Resend) ---
  try {
    const cfRes = await fetch('./api/send_lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      keepalive: true,
      body: JSON.stringify({
        ...payload,
        project: PROJECT.name,
      }),
    });
    const contentType = cfRes.headers.get('content-type') || '';
    if (cfRes.ok && contentType.includes('application/json')) {
      const cfData = await cfRes.json().catch(() => null);
      if (cfData?.ok) {
        return { ok: true, emailSent: true, channel: cfData.channel || 'resend' };
      }
    }
  } catch {
    // Endpoint unavailable (e.g. local Vite dev); fall through to configured fallbacks
  }

  // --- 2. Google Apps Script (Free, Unlimited, Gmail + Google Sheets) ---
  if (googleScriptUrl) {
    try {
      await fetch(googleScriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        keepalive: true,
        body: JSON.stringify({
          ...payload,
          project: PROJECT.name,
          targetEmail,
          submittedAt,
        }),
      });
      return { ok: true, emailSent: true, channel: 'google_script' };
    } catch (err) {
      console.warn('[Lead] Google Apps Script error:', err);
    }
  }

  // --- 3. Web3Forms (Free 250/mo, instant from localhost & live site) ---
  if (hasRealWeb3Key) {
    try {
      const bodyLines = [
        `Name: ${payload.name}`,
        `Mobile: +91 ${payload.mobile}`,
        `Email: ${payload.email || '—'}`,
        `Configuration: ${payload.configuration || '—'}`,
        payload.visitDate ? `Preferred Visit: ${payload.visitDate} at ${payload.visitTime || 'flexible'}` : null,
        `Source: ${payload.source || 'website'}`,
        `Submitted: ${submittedAt}`,
      ]
        .filter(Boolean)
        .join('\n');

      const w3Res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        keepalive: true,
        body: JSON.stringify({
          access_key: web3Key,
          subject,
          message: bodyLines,
          name: payload.name,
          email: payload.email || `noreply+${payload.mobile}@techtonakhand.lead`,
          phone: payload.mobile,
          configuration: payload.configuration,
          source: payload.source,
          from_name: 'Techton Akhand Website',
        }),
      });
      const w3Data = await w3Res.json().catch(() => null);
      if (w3Res.ok && w3Data?.success) {
        return { ok: true, emailSent: true, channel: 'web3forms' };
      }
      console.warn('[Lead] Web3Forms response:', w3Data);
    } catch (err) {
      console.warn('[Lead] Web3Forms error:', err);
    }
  }

  // --- 4. Formspree (Free 50/mo) ---
  if (formspreeUrl) {
    try {
      const fsRes = await fetch(formspreeUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        keepalive: true,
        body: JSON.stringify({
          _subject: subject,
          project: PROJECT.name,
          name: payload.name,
          mobile: `+91 ${payload.mobile}`,
          email: payload.email || 'Not provided',
          configuration: payload.configuration,
          visitDate: payload.visitDate || 'Not specified',
          visitTime: payload.visitTime || 'Not specified',
          source: payload.source,
          submittedAt,
        }),
      });
      if (fsRes.ok) {
        return { ok: true, emailSent: true, channel: 'formspree' };
      }
    } catch (err) {
      console.warn('[Lead] Formspree error:', err);
    }
  }

  // --- 5. First-party PHP mailer (opt-in only; skipped on Cloudflare static hosting) ---
  if (enablePhpMailer) {
    try {
      const phpRes = await fetch('./api/send_lead.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        keepalive: true,
        body: JSON.stringify(payload),
      });
      const contentType = phpRes.headers.get('content-type') || '';
      if (phpRes.ok && contentType.includes('application/json')) {
        const phpData = await phpRes.json().catch(() => null);
        if (phpData?.ok) {
          return { ok: true, emailSent: true, channel: 'php' };
        }
      }
    } catch {
      // Not on a PHP host
    }
  }

  // --- 6. FormSubmit AJAX fallback (requires live HTTP domain + 1-time activation) ---
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      keepalive: true,
      body: JSON.stringify({
        _subject: subject,
        _template: 'table',
        _captcha: 'false',
        ...(payload.email ? { _replyto: payload.email } : {}),
        project: PROJECT.name,
        name: payload.name,
        mobile: `+91 ${payload.mobile}`,
        email: payload.email || 'Not provided',
        configuration: payload.configuration || 'Not specified',
        visit_date: payload.visitDate || 'Not specified',
        visit_time: payload.visitTime || 'Not specified',
        source: payload.source || 'website',
        submitted_at: submittedAt,
      }),
    });
    const data = await res.json().catch(() => null);
    const emailSent = Boolean(res.ok && (data?.success === 'true' || data?.success === true));
    if (!emailSent) {
      console.warn(
        '[Lead] FormSubmit did not deliver email:',
        data?.message || `HTTP ${res.status}`,
        '— Tip: Add VITE_WEB3FORMS_KEY or VITE_GOOGLE_SCRIPT_URL in .env for instant free delivery.'
      );
    }
    return { ok: true, emailSent, channel: 'formsubmit', reason: data?.message };
  } catch (err) {
    console.warn('[Lead] FormSubmit unreachable:', err);
    return { ok: true, emailSent: false, channel: 'offline' };
  }
}
