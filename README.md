# Techton Akhand — Vasai East

Rebuilt modern, conversion-focused landing site for **Techton Akhand** by **Techton Lifespaces** (Since 1974), using the original mirrored assets from `https://akhandplus.in/`.

## Tech Stack
- **Vite 6 + React 19 + Tailwind CSS v4** — builds to a zero-cold-start static bundle (`dist/`) ideal for Hostinger `public_html`.

## Local Development
```bash
npm install
npm run dev
```

## Production Build & Hostinger Deployment (`public_html`)
```bash
npm run build
```
Upload the **contents** of `dist/` directly into your Hostinger `public_html/` directory via File Manager or FTP (`ftp://bombaysites.in`).

## Lead Capture Endpoint (Optional)
By default, all lead forms validate Indian mobile numbers, run OTP verification, fire GTM (`GTM-K8W8TCDQ`) `dataLayer` events (`form_submit`, `brochure_download`, `whatsapp_click`, `call_click`, `site_visit_booked`), and unlock:
1. Sales Gallery full address + Google Maps directions
2. Direct Call links (`+91 97696 60605` / `+91 93257 78103`)
3. Direct WhatsApp handoff to **`+91 81800 29929`** with pre-filled details
4. Instant `Techton_Akhand_Brochure.pdf` download

To also post leads to Google Sheets, Formspree, or a PHP/CRM webhook, create a `.env` file before building:
```env
VITE_LEAD_ENDPOINT=https://your-webhook-or-api-endpoint
```
