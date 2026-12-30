const DEFAULT_TO_EMAIL = 'bombaysites@gmail.com';
const DEFAULT_FROM_EMAIL = 'Techton Akhand Leads <leads@akhandelite.in>';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=UTF-8',
      'Cache-Control': 'no-store',
    },
  });
}

function cleanLine(val, maxLen = 200) {
  return String(val ?? '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function escapeHtml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatIstTimestamp(date = new Date()) {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(date);
  } catch {
    return date.toISOString();
  }
}

export async function onRequestPost({ request, env }) {
  let data;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, error: 'Invalid JSON payload' }, 400);
  }

  if (!data || typeof data !== 'object') {
    return json({ ok: false, error: 'Invalid payload' }, 400);
  }

  // Silent honeypot check for automated bots
  if (cleanLine(data.website_url)) {
    return json({ ok: true, channel: 'resend' });
  }

  const name = cleanLine(data.name, 120);
  const mobileDigits = String(data.mobile ?? '').replace(/\D/g, '').slice(-10);
  const email = cleanLine(data.email, 160);
  const configuration = cleanLine(data.configuration, 120) || 'Not specified';
  const visitDate = cleanLine(data.visitDate, 40);
  const visitTime = cleanLine(data.visitTime, 40);
  const source = cleanLine(data.source, 80) || 'website';
  const project = cleanLine(data.project, 80) || 'Techton Akhand';

  if (name.length < 2 || !/^[6-9]\d{9}$/.test(mobileDigits)) {
    return json({ ok: false, error: 'Invalid name or 10-digit Indian mobile number' }, 400);
  }

  const validEmail = email && EMAIL_RE.test(email) ? email : '';
  const apiKey = String(env.RESEND_API_KEY || '').trim();
  if (!apiKey) {
    console.error(JSON.stringify({ event: 'lead_error', reason: 'missing_resend_api_key', source }));
    return json({ ok: false, error: 'Email service is not configured' }, 503);
  }

  const toEmail = String(env.LEAD_TO_EMAIL || DEFAULT_TO_EMAIL).trim();
  const fromEmail = String(env.RESEND_FROM_EMAIL || DEFAULT_FROM_EMAIL).trim();
  const toList = toEmail
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean);

  if (toList.length === 0) {
    console.error(JSON.stringify({ event: 'lead_error', reason: 'empty_recipient_list', source }));
    return json({ ok: false, error: 'Recipient email is not configured' }, 503);
  }

  const submittedAt = formatIstTimestamp();
  const subject = `New Enquiry — ${configuration} | ${name}`;
  const visitSummary = visitDate ? `${visitDate}${visitTime ? ` (${visitTime})` : ''}` : 'Not specified';

  const text = [
    `New website enquiry received for ${project}:`,
    '',
    `Name: ${name}`,
    `Mobile: +91 ${mobileDigits}`,
    `Email: ${validEmail || 'Not provided'}`,
    `Configuration: ${configuration}`,
    `Preferred Visit: ${visitSummary}`,
    `Source: ${source}`,
    `Submitted (IST): ${submittedAt}`,
    '',
    `WhatsApp: https://wa.me/91${mobileDigits}`,
  ].join('\n');

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#1C1B19;border:1px solid #E7E1D6;border-radius:12px;overflow:hidden">
      <div style="background:#1C1B19;color:#FAF8F4;padding:18px 22px">
        <p style="margin:0;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#E5C896">${escapeHtml(project)}</p>
        <h2 style="margin:6px 0 0;font-size:18px">New Website Enquiry</h2>
      </div>
      <div style="padding:20px 22px;background:#ffffff">
        <table style="width:100%;border-collapse:collapse;font-size:14px">
          <tr><td style="padding:8px 0;color:#6B655D;width:140px">Name</td><td style="padding:8px 0;font-weight:600">${escapeHtml(name)}</td></tr>
          <tr><td style="padding:8px 0;color:#6B655D;border-top:1px solid #F0EBE1">Mobile</td><td style="padding:8px 0;border-top:1px solid #F0EBE1;font-weight:600"><a href="tel:+91${mobileDigits}" style="color:#1C1B19;text-decoration:none">+91 ${mobileDigits}</a></td></tr>
          <tr><td style="padding:8px 0;color:#6B655D;border-top:1px solid #F0EBE1">Email</td><td style="padding:8px 0;border-top:1px solid #F0EBE1">${validEmail ? `<a href="mailto:${escapeHtml(validEmail)}" style="color:#8C6A32">${escapeHtml(validEmail)}</a>` : 'Not provided'}</td></tr>
          <tr><td style="padding:8px 0;color:#6B655D;border-top:1px solid #F0EBE1">Configuration</td><td style="padding:8px 0;border-top:1px solid #F0EBE1">${escapeHtml(configuration)}</td></tr>
          <tr><td style="padding:8px 0;color:#6B655D;border-top:1px solid #F0EBE1">Preferred Visit</td><td style="padding:8px 0;border-top:1px solid #F0EBE1">${escapeHtml(visitSummary)}</td></tr>
          <tr><td style="padding:8px 0;color:#6B655D;border-top:1px solid #F0EBE1">Source</td><td style="padding:8px 0;border-top:1px solid #F0EBE1">${escapeHtml(source)}</td></tr>
          <tr><td style="padding:8px 0;color:#6B655D;border-top:1px solid #F0EBE1">Submitted (IST)</td><td style="padding:8px 0;border-top:1px solid #F0EBE1">${escapeHtml(submittedAt)}</td></tr>
        </table>
        <div style="margin-top:18px">
          <a href="https://wa.me/91${mobileDigits}" style="display:inline-block;background:#1E8E5A;color:#ffffff;text-decoration:none;font-size:13px;font-weight:600;padding:10px 16px;border-radius:8px;margin-right:8px">Message on WhatsApp</a>
          <a href="tel:+91${mobileDigits}" style="display:inline-block;background:#B08D57;color:#ffffff;text-decoration:none;font-size:13px;font-weight:600;padding:10px 16px;border-radius:8px">Call Now</a>
        </div>
      </div>
    </div>
  `.trim();

  const resendPayload = {
    from: fromEmail,
    to: toList,
    subject,
    text,
    html,
    ...(validEmail ? { reply_to: validEmail } : {}),
  };

  try {
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(resendPayload),
    });

    const resendData = await resendRes.json().catch(() => null);
    if (!resendRes.ok) {
      console.error(
        JSON.stringify({
          event: 'lead_resend_failed',
          status: resendRes.status,
          source,
          error: resendData?.message || resendData?.name || 'unknown',
        })
      );
      return json({ ok: false, error: 'Failed to send enquiry email' }, 502);
    }

    console.log(JSON.stringify({ event: 'lead_sent', channel: 'resend', source, id: resendData?.id || null }));
    return json({ ok: true, channel: 'resend', id: resendData?.id || null });
  } catch (err) {
    console.error(JSON.stringify({ event: 'lead_resend_exception', source, error: String(err) }));
    return json({ ok: false, error: 'Email service unreachable' }, 502);
  }
}

export function onRequestOptions() {
  return new Response(null, { status: 204 });
}
