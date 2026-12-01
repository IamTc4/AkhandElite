/**
 * FREE UNLIMITED LEAD MAILER + GOOGLE SHEETS CRM (Google Apps Script)
 * -------------------------------------------------------------------
 * Sends every website enquiry directly to bombaysites@gmail.com
 * AND saves a row in your Google Sheet — 100% free, unlimited leads/month,
 * works from localhost AND live domain without monthly limits.
 *
 * 2-MINUTE SETUP:
 * 1. Create a new Google Sheet at https://sheets.new
 * 2. Top menu: Extensions -> Apps Script
 * 3. Delete existing code and paste this entire script. Save (Ctrl+S).
 * 4. Click Deploy -> New deployment -> Type: Web app
 *      - Execute as: Me
 *      - Who has access: Anyone
 *    Click Deploy & authorize Gmail/Sheets access.
 * 5. Copy the Web App URL (ends with /exec)
 * 6. Paste it into .env as:
 *      VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/.../exec
 * 7. Restart `npm run dev` or rebuild `npx vite build`.
 */

const LEAD_RECIPIENT_EMAIL = 'bombaysites@gmail.com';

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents || '{}');
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Timestamp (IST)',
        'Project',
        'Name',
        'Mobile',
        'Email',
        'Configuration',
        'Visit Date',
        'Visit Time',
        'Source',
      ]);
    }

    var istTime = Utilities.formatDate(
      new Date(),
      'Asia/Kolkata',
      'dd MMM yyyy, hh:mm a'
    );

    sheet.appendRow([
      istTime,
      data.project || 'Techton Akhand',
      data.name || '',
      data.mobile ? '+91 ' + data.mobile : '',
      data.email || '',
      data.configuration || '',
      data.visitDate || '',
      data.visitTime || '',
      data.source || 'website',
    ]);

    var subject =
      'New Lead: ' +
      (data.name || 'Visitor') +
      ' — ' +
      (data.configuration || 'Techton Akhand');

    var body = [
      'New website enquiry received for Techton Akhand:',
      '',
      'Name: ' + (data.name || '—'),
      'Mobile: +91 ' + (data.mobile || '—'),
      'Email: ' + (data.email || 'Not provided'),
      'Configuration: ' + (data.configuration || 'Not specified'),
      'Visit Date: ' + (data.visitDate || 'Not specified'),
      'Visit Time: ' + (data.visitTime || 'Not specified'),
      'Source: ' + (data.source || 'website'),
      'Time (IST): ' + istTime,
    ].join('\n');

    MailApp.sendEmail({
      to: LEAD_RECIPIENT_EMAIL,
      subject: subject,
      body: body,
      replyTo: data.email || LEAD_RECIPIENT_EMAIL,
    });

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
