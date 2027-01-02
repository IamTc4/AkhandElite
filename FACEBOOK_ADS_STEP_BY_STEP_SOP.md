# Techton Akhand — Click-by-Click Facebook Page & 2-Campaign Meta Ads Setup SOP

This is an exact, screen-by-screen, toggle-by-toggle operational checklist. Keep this open on one screen while clicking through **Facebook**, **Meta Business Suite**, **Google Tag Manager**, and **Meta Ads Manager** on the other.

---

## Phase 1: Create & Configure the Facebook Business Page (15 Mins)

### Step 1.1 — Create the Page
1. Log in to your personal Facebook account on desktop and open **`https://www.facebook.com/pages/create`**.
2. Fill in the left panel:
   - **Page name:** `Techton Akhand — Vasai East`
   - **Category:** Type and select `Real Estate` (then add `Apartment & Condo Building` and `Real Estate Developer`).
   - **Bio:** `G+33 Sky-Rise 1 & 2 BHK Homes in Vasai East. 1.5 Acre Open Space & 33+ Amenities. Starts ₹39.99L*`
3. Click **Create Page**.

### Step 1.2 — Contact, Location & Hours (Step 2 of 5)
1. **Website:** `https://akhandelite.in/?utm_source=facebook&utm_medium=organic&utm_campaign=page_bio`
2. **Phone number:** Country `IN +91` → `8180029929`
3. **Email:** `bombaysites@gmail.com`
4. **Address:** `R.NO. 275 & 277, Yashwant Smart City, Madhuban, Vasai East`
5. **City/Town:** `Vasai, Maharashtra` | **Postcode:** `401208`
6. **Hours:** Select **Open at selected hours** → Set `Monday` through `Sunday`: `10:00 AM` to `07:00 PM`.
7. Click **Next**.

### Step 1.3 — Visuals & Action Button (Step 3 of 5)
1. **Add Profile Picture:** Upload `public/assets/logos/v_logo.png`.
2. **Add Cover Photo:** Upload `public/assets/renders/render-elevation-day.jpg` (drag vertically so the towers are centered).
3. Click **Add Action Button** → **Try it** → Select **`Send WhatsApp Message`** → Click **Next**.
4. Enter `+91 81800 29929` → Click **Send Code** → Enter the 5-digit code received on WhatsApp Business → Click **Save**.
5. Click **Next** (Step 4: Connect WhatsApp is already done; Step 5: Skip inviting friends for now or invite your team; keep **Page notifications on your profile** = `ON`) → Click **Done**.

### Step 1.4 — Crucial Minor Page Settings (Do Not Skip)
Switch into your new Page profile (top-right avatar → select **Techton Akhand — Vasai East**), then go to **Settings & privacy → Settings**:

| Setting Path | Exact Setting to Apply | Why |
|---|---|---|
| **Page setup → Name & Username** | Set Username to `techtonakhandvasai` (or `akhandelite`) | Clean URL `fb.com/techtonakhandvasai` for trust |
| **About → Contact and basic info → Price range** | Select `₹₹` | Matches ₹39.99L–₹62.99L segment |
| **About → Details → Additional Information / Intro** | Paste the full MahaRERA About text from `FACEBOOK_ADS_STRATEGY.md` | Legal MahaRERA transparency |
| **Audience and visibility → Page and tagging** | *"Who can post on your Page?"* → **Only me**; *"Review posts you're tagged in"* → **ON** | Prevents broker spam on your timeline |
| **Audience and visibility → Public posts → Comment moderation** | **Profanity filter:** `Medium`; **Hide comments containing certain words:** add `spam, fake, scam, broker, call me, whatsapp me, cheap` | Protects ad comment sections from competing brokers |
| **Linked accounts → Instagram** | Connect your Instagram Business account (if you have one) | Lets ads run smoothly on IG Reels & Feed with a clickable profile |

### Step 1.5 — Set Automated Messenger Instant Reply
1. Open **`https://business.facebook.com`** → **Inbox** → **Automations** (top right) → **Create Automation** → **Instant Reply**.
2. Toggle **Instant Reply = ON** for **Messenger** (and Instagram if linked).
3. Paste this message:
   ```text
   Thank you for contacting Techton Akhand, Vasai East! 🏙️
   1 BHK (440–501 sq.ft.) starts ₹39.99 Lacs* | 2 BHK (710–750 sq.ft.) starts ₹62.99 Lacs*.
   For instant Floor Plans, Brochure PDF & Site Visit booking, WhatsApp us directly at +91 81800 29929 or visit https://akhandelite.in/
   ```
4. Click **Save Changes**.

### Step 1.6 — Seed 5 Organic Posts & Pin Video
Publish the 5 posts listed in `FACEBOOK_ADS_STRATEGY.md` (Section 1.4). On Post #1 (your `public/assets/video/IMG_3369.MP4` walkthrough video), click the **`...`** menu → **Pin post**.

---

## Phase 2: Meta Business Portfolio, Ad Account, Billing & Pixel (20 Mins)

### Step 2.1 — Create Business Portfolio & Ad Account
1. Go to **`https://business.facebook.com/settings`** (create a Business Portfolio named `Techton Akhand` if you don't already have one).
2. Left menu → **Accounts → Pages** → Confirm `Techton Akhand — Vasai East` is listed (if not, click **Add → Add a Page**).
3. Left menu → **Accounts → WhatsApp accounts** → Confirm `+91 81800 29929` is connected.
4. Left menu → **Accounts → Ad accounts** → Click **Add → Create a new ad account**:
   - **Ad account name:** `Techton Akhand — Vasai East`
   - **Time zone:** `(GMT+05:30) Asia/Kolkata` *(CRITICAL — cannot be changed later)*
   - **Currency:** `INR — Indian Rupee` *(CRITICAL — cannot be changed later)*
   - Click **Next** → Select **My business** → Click **Create**.
   - On the Assign People popup: Check your own name → Toggle **Full control (Manage ad account) = ON** → Click **Assign**.

### Step 2.2 — Billing & India GST Setup
1. In **Business Settings → Billing & payments** → Click **Payment methods** → Select your Ad Account → **Add payment method**.
2. Location: `India` | Currency: `INR` | Time zone: `Asia/Kolkata`.
3. Add **UPI / Credit Card / Debit Card / NetBanking**. *(Note: Prepaid UPI/NetBanking works reliably in India without international card declines; keep ₹3,000–₹5,000 buffer loaded so ads never pause mid-learning.)*
4. Under **Business info**, enter your **Business Name, Address, and GSTIN** (if registered) so Meta issues compliant GST invoices.

### Step 2.3 — Create Meta Pixel & Wire It into GTM (`GTM-K8W8TCDQ`)
1. In **Business Settings → Data sources → Datasets** → Click **Add** → Name it `Techton Akhand Website Pixel` → Click **Create**.
2. Click **Assign Assets** → Select your Ad Account (`Techton Akhand — Vasai East`) → **Add**.
3. Click **Open in Events Manager** → Copy the **Dataset ID (Pixel ID)** (15–16 digits).
4. Open **Google Tag Manager** (`https://tagmanager.google.com`) → Open container **`GTM-K8W8TCDQ`**.
5. **Create Tag 1 (Base Pixel — Fires on All Pages):**
   - Tags → **New** → Tag Type: **Custom HTML** → Name: `Meta Pixel - Base Code`.
   - Paste standard Meta Pixel base script with your Pixel ID.
   - Triggering: Select **`All Pages`**. Save.
6. **Create Tags 2–5 (Conversion Events — Mapped to Your Existing `src/utils/leadHandler.js`):**
   For each row below, create a **Custom Event Trigger** (Triggers → New → Custom Event → enter exact Event name), then a **Custom HTML Tag**:

   | GTM Custom Event Name | Custom HTML Tag Code | Meta Event Purpose |
   |---|---|---|
   | `form_submit` | `<script>fbq('track', 'Lead');</script>` | Primary enquiry conversion |
   | `site_visit_booked` | `<script>fbq('track', 'Schedule');</script>` | Site visit booking conversion |
   | `whatsapp_click` | `<script>fbq('track', 'Contact', {content_name: 'WhatsApp'});</script>` | WhatsApp intent tracking |
   | `call_click` | `<script>fbq('track', 'Contact', {content_name: 'Phone Call'});</script>` | Call tap tracking |
   | `brochure_download` | `<script>fbq('track', 'ViewContent', {content_name: 'Brochure PDF'});</script>` | High-intent retargeting signal |

   *(Set Tag Sequencing on Tags 2–5: **Advanced Settings → Tag Sequencing → Fire a tag before this tag fires → `Meta Pixel - Base Code`**.)*
7. Click **Submit → Publish** in GTM.
8. **Verify:** Visit `https://akhandelite.in/` with the **Meta Pixel Helper** Chrome extension and confirm `PageView` fires green; test clicking WhatsApp and submitting a test form to confirm `Contact` and `Lead` fire.

### Step 2.4 — Verify Domain (`akhandelite.in`)
1. In **Business Settings → Brand Safety and Suitability → Domains** → Click **Add → Create a new domain**.
2. Enter `akhandelite.in` → Click **Add**.
3. Copy the **DNS TXT record** (or HTML meta-tag) → Add it to your domain DNS (Hostinger/Cloudflare) → Click **Verify Domain**.

---

## Phase 3: Create Custom Audiences (Before Building Campaign 2)

Go to **Meta Ads Manager (`https://adsmanager.facebook.com`)** → Left menu (**All tools**) → **Audiences**. Create these **5 Custom Audiences**:

1. **Website Visitors (30 Days):**
   - Click **Create Audience → Custom Audience → Website** → Source: `Techton Akhand Website Pixel` → Events: `All website visitors` → Retention: `30` days → Name: `TA_Web_Visitors_30D` → Create.
2. **Walkthrough Video Viewers (50% — 30 Days):**
   - **Create Audience → Custom Audience → Video** → Engagement: `People who have watched at least 50% of your video` → Choose videos → Select your Page `Techton Akhand — Vasai East` → Check `IMG_3369.MP4` → Retention: `30` days → Name: `TA_Video_50Pct_30D` → Create.
3. **Facebook Page Engagers (30 Days):**
   - **Create Audience → Custom Audience → Facebook Page** → Page: `Techton Akhand — Vasai East` → Events: `Everyone who engaged with your Page` → Retention: `30` days → Name: `TA_Page_Engagers_30D` → Create.
4. **Form Opened But Not Submitted (30 Days):** *(Create right after you create your Instant Form in Phase 4)*
   - **Create Audience → Custom Audience → Lead form** → Events: `People who opened but didn't submit form` → Select `TA_LeadForm_HigherIntent_v1` → Retention: `30` days → Name: `TA_Form_Opened_NotSubmitted_30D`.
5. **Form Submitted Exclusion (14 Days):** *(Create right after Phase 4)*
   - **Create Audience → Custom Audience → Lead form** → Events: `People who opened and submitted form` → Select `TA_LeadForm_HigherIntent_v1` → Retention: `14` days → Name: `TA_Form_Submitted_14D`.

---

## Phase 4: Build Campaign 1 — High-Intent Lead Generation (Every Minor Setting)

Go to **Meta Ads Manager** → Click the green **`+ Create`** button.

### Step 4.1 — Campaign 1 Level Settings
| Setting | Exact Selection |
|---|---|
| **Buying type** | `Auction` |
| **Campaign objective** | `Leads` → Click **Continue** |
| **Campaign setup** | Select **`Manual leads campaign`** *(Do NOT select Tailored leads campaign — it hides targeting controls)* → Click **Continue** |
| **Campaign name** | `C1_Leads_InstantForm_TechtonAkhand_VasaiEast` |
| **Special Ad Categories** | Leave empty unless Meta flags your account; if flagged/prompted for Real Estate, select **`Housing`** (country: `India`) |
| **A/B test** | `OFF` |
| **Advantage+ campaign budget (CBO)** | **`ON`** |
| **Campaign budget** | `Daily budget` → Enter **`₹2,100`** *(for ₹3,000/day total Growth plan; or `₹1,050` for Starter)* |
| **Campaign bid strategy** | `Highest volume` |
| **Ad scheduling** | `Run ads all the time` |

Click **Next** to go to Ad Set level.

---

### Step 4.2 — Ad Set 1A (1 BHK — First-Time Buyers) Settings
| Setting | Exact Selection |
|---|---|
| **Ad set name** | `AS1A_1BHK_VasaiToBorivali_25to42` |
| **Conversion location** | **`Instant forms`** |
| **Performance goal** | `Maximize number of leads` |
| **Facebook Page** | Select `Techton Akhand — Vasai East` → Click **View Terms** and **Accept Meta Lead Ads Terms** *(required once!)* |
| **Cost per result goal** | Leave **blank** |
| **Dynamic creative** | `OFF` |
| **Budget & Schedule → Start date** | Set to **Tomorrow, 06:00 AM IST** (gives the algorithm a clean 24-hour budget cycle) |
| **End date** | Leave **unchecked** |
| **Ad set spend limits** *(click "Show more options")* | Check **"Add spend limits to this ad set"** → Daily minimum: **`₹900`** *(₹450 if Starter)* — guarantees CBO spends on both 1 BHK and 2 BHK |
| **Audience Controls** | Scroll down and click **"Switch to original audience options"** → Confirm **"Use original audience"** *(gives you strict local geo & age control)* |
| **Locations** | Click dropdown → Select **"People living in or recently in this location"** (if available; otherwise default). Drop Pin at `19.393982, 72.847200` (`Vasai East`) with `+15 km` radius, AND add cities: `Vasai-Virar`, `Nallasopara`, `Naigaon`, `Mira-Bhayandar`, `Dahisar`, `Borivali` |
| **Age** | `25` to `42` |
| **Gender** | `All` |
| **Detailed targeting** | Click **Edit** → Add: `Real estate`, `Apartments`, `Home loan`, `MagicBricks`, `99acres.com`, `Housing.com`, `NoBroker`, `First-time buyer`. Keep **"Reach people beyond your detailed targeting selections"** = **`OFF`** if Estimated Audience Size is > 5,00,000 (turn `ON` only if < 3,00,000). |
| **Languages** | `English (All)`, `Hindi`, `Marathi` |
| **Placements** | Click **Edit** → Select **`Manual placements`** |
| **Manual Placements Checkboxes** | **Platforms:** Check `Facebook` + `Instagram`. **UNCHECK** `Audience Network` & `Messenger`.<br>**Check ONLY:** `Facebook Feed`, `Instagram Feed`, `Facebook Marketplace`, `Facebook Reels`, `Instagram Reels`, `Facebook Stories`, `Instagram Stories`.<br>**UNCHECK:** `Facebook right column`, `Search results`, `In-stream videos`, `Apps and sites`. *(Eliminates accidental mobile game clicks!)* |

Click **Next** to go to Ad level.

---

### Step 4.3 — Ad 1A-1 & Instant Form Creation (Click-by-Click)
1. **Ad name:** `Ad1A_1_1BHK_StopPayingRent_Elevation`
2. **Identity:** Facebook Page = `Techton Akhand — Vasai East` | Instagram Account = your linked IG (or "Use Facebook Page").
3. **Ad setup:** `Create ad` → Format: `Single image or video` → **UNCHECK** `Multi-advertiser ads` *(prevents competitor property ads appearing next to yours!)*.
4. **Ad creative → Add Media → Add Image:** Upload `public/assets/renders/render-elevation-day.jpg`.
   - On the **Crop** screen: Select `Original` or `1:1` for Feeds, `9:16` (or `Original`) for Stories/Reels.
   - On the **Enhancements (Advantage+ creative)** screen:
     - **TURN OFF:** `Music`, `3D animation`, `Image templates`, `Expand image`, `Text improvements` *(keeps your architectural render clean and prevents MahaRERA text truncation)*.
     - **Optional ON:** `Standard enhancements / Brightness` only if preview looks sharp.
5. **Primary text:** Paste **Ad 1A-1 Primary Text** from `FACEBOOK_ADS_STRATEGY.md`.
6. **Headline:** `1 BHK Sky-Rise Homes · ₹39.99 Lacs*`
7. **Description:** `440–501 sq.ft. · Vasai East`
8. **Call to action:** `Get quote`
9. **Destination → Instant Form → Click `Create form`:**
   - **Form name:** `TA_LeadForm_HigherIntent_v1`
   - **Form type:** Select **`Higher intent`** *(CRITICAL — adds a "Slide to submit" review screen that stops accidental junk leads)*
   - **Intro:**
     - Background image: `Use uploaded image` → upload `render-elevation-day.jpg`
     - Greeting Headline: `Get Techton Akhand Brochure & Price Sheet`
     - Description → Select **List**:
       - `1 BHK (440–501 sq.ft.) from ₹39.99 Lacs* | 2 BHK from ₹62.99 Lacs*`
       - `3 G+33 Towers · 1.5 Acre Open Space · 33+ Amenities · Vasai East`
       - `MahaRERA Registered · Bank Loans (SBI, HDFC, ICICI, Axis, LIC HFL)`
   - **Questions:**
     - Click **`+ Add question` → `Multiple choice`** (Question 1):
       - Question: `Which configuration are you interested in?`
       - Answers: `1 BHK (Starts ₹39.99 Lacs*)` | `2 BHK (Starts ₹62.99 Lacs*)` | `Both / Jodi Option`
     - Click **`+ Add question` → `Multiple choice`** (Question 2):
       - Question: `When do you plan to book?`
       - Answers: `Within 1 Month` | `1–3 Months` | `3–6 Months`
     - Click **`+ Add question` → `Multiple choice`** (Question 3):
       - Question: `When would you like to visit our Vasai East Sales Gallery?`
       - Answers: `This Weekend` | `This Weekday` | `Share Brochure on WhatsApp First`
     - **Contact information (Prefill questions):**
       - Description: `Enter your WhatsApp-enabled number to receive the official brochure & floor plans.`
       - Fields: `Full name`, `Phone number`, `Email`
   - **Privacy policy:**
     - Link text: `Privacy Policy` | Link URL: `https://akhandelite.in/`
     - **Add custom disclaimer (recommended):** Title `MahaRERA Disclosure` → Text: `MahaRERA Reg. Nos.: P99000079420, P99000053393, P99000054814, P99000054800. Details at maharera.maharashtra.gov.in. *T&C Apply.`
   - **Ending (Message for leads):**
     - Headline: `Brochure & Floor Plan Request Confirmed!`
     - Description: `Tap below to receive the brochure & floor plans instantly on WhatsApp (+91 81800 29929).`
     - Action Button: `View website` → CTA Text: `Get Brochure on WhatsApp` → Link: `https://wa.me/918180029929?text=Hi%2C%20I%20just%20submitted%20my%20enquiry%20on%20Facebook%20for%20Techton%20Akhand%2C%20Vasai%20East.%20Please%20share%20the%20brochure%20and%20floor%20plans.`
   - Click **Create Form** (blue button).
10. **Tracking (bottom of Ad):**
    - Check **`Website events`** → Select `Techton Akhand Website Pixel`.
    - Click **Build a URL parameter** (or paste in URL parameters):
      `utm_source=meta&utm_medium=paid_social&utm_campaign=c1_leads_1bhk&utm_content={{ad.name}}`

### Step 4.4 — Add Ad 1A-2 (Carousel) & Ad 1A-3 (Video)
1. In the left sidebar, hover over `Ad1A_1_1BHK_StopPayingRent_Elevation` → Click **`...` → Quickly duplicate**.
2. Rename to `Ad1A_2_1BHK_Carousel_5Cards` → Change Format to **`Carousel`** → Uncheck *"Automatically show the best performing cards first"* (keep your story order 1→5) → Add the 5 cards from `FACEBOOK_ADS_STRATEGY.md` (Section 4).
3. Duplicate once more → Rename to `Ad1A_3_1BHK_WalkthroughVideo` → Format: `Single image or video` → Upload `public/assets/video/IMG_3369.MP4` (or a 30s trimmed cut) → Select thumbnail frame `render-aerial-podium.jpg`.

### Step 4.5 — Duplicate Ad Set 1A → Create Ad Set 1B (2 BHK)
1. In the left sidebar, hover over `AS1A_1BHK_VasaiToBorivali_25to42` → Click **`...` → Duplicate** → Select **Original campaign** → Click **Duplicate**.
2. Make these exact changes on the duplicated Ad Set:
   - **Ad set name:** `AS1B_2BHK_VasaiToMaladThane_30to52`
   - **Daily minimum spend limit:** `₹800` *(₹400 if Starter)*
   - **Locations:** Keep Vasai–Borivali + **Add** `Kandivali`, `Malad`, `Thane West`.
   - **Age:** `30` to `52`
   - **Detailed targeting:** Swap to `Luxury real estate`, `Interior design`, `Home loan`, `Parents (All)`, `Architecture`, `Real estate investing`, `HDFC Bank`, `State Bank of India`.
3. Update the ads inside Ad Set 1B to use **2 BHK copy** (`₹62.99 Lacs*`, `710–750 sq.ft.`, `render-infinity-pool.jpg`, `render-podium-lawn.jpg`) and change UTM `utm_campaign=c1_leads_2bhk`.
4. Click **Publish** on Campaign 1! *(Now go back to Phase 3 and create Audiences #4 and #5 using `TA_LeadForm_HigherIntent_v1`.)*

---

## Phase 5: Build Campaign 2 — Discovery + Warm Retargeting (Every Minor Setting)

Click the green **`+ Create`** button again in Meta Ads Manager.

### Step 5.1 — Campaign 2 Level Settings
| Setting | Exact Selection |
|---|---|
| **Buying type** | `Auction` |
| **Campaign objective** | `Leads` → Select **`Manual leads campaign`** → Continue |
| **Campaign name** | `C2_Discovery_And_Retargeting_TechtonAkhand` |
| **Advantage+ campaign budget (CBO)** | **`OFF`** *(CRITICAL! Use Ad Set Budget Optimization here so the large cold audience in 2A does NOT steal budget from the small warm audience in 2B)* |

Click **Next**.

---

### Step 5.2 — Ad Set 2A (Cold Local Video & Website Feeder — 10% of Total Budget)
| Setting | Exact Selection |
|---|---|
| **Ad set name** | `AS2A_Cold_LocalVideo_WebFeeder_VasaiVirar` |
| **Conversion location** | **`Website`** |
| **Performance goal** | `Maximize number of landing page views` *(or `Maximize number of conversions` → Event: `ViewContent` / `Lead` once Pixel has data)* |
| **Daily budget** | **`₹300`** *(₹150 if Starter)* |
| **Audience** | Switch to **Original audience options** → Locations: `Vasai East (+15 km)`, `Vasai-Virar`, `Naigaon`, `Nallasopara`, `Mira-Bhayandar` |
| **Age** | `25` to `50` |
| **Detailed targeting** | Leave **BLANK** (broad local targeting — let the video filter interested homebuyers cheaply) |
| **Placements** | Manual → `Facebook Feed`, `Instagram Feed`, `Facebook Reels`, `Instagram Reels`, `Facebook Stories`, `Instagram Stories` (uncheck Audience Network) |
| **Ad Creative** | Upload `public/assets/video/IMG_3369.MP4` → Destination URL: `https://akhandelite.in/` → URL Parameters: `utm_source=meta&utm_medium=paid_social&utm_campaign=c2_discovery_video&utm_content={{ad.name}}` → CTA: `Learn More` |

---

### Step 5.3 — Ad Set 2B (Warm Retargeting → Click-to-WhatsApp Site Visit Closer — 20% of Total Budget)
In the left sidebar, click **`+`** next to Campaign 2 → **Create Ad Set**.

| Setting | Exact Selection |
|---|---|
| **Ad set name** | `AS2B_WarmRetargeting_WhatsApp_SiteVisit` |
| **Conversion location** | **`WhatsApp`** |
| **Performance goal** | `Maximize number of conversations` |
| **Facebook Page & WhatsApp** | `Techton Akhand — Vasai East` + `+91 81800 29929` |
| **Daily budget** | **`₹600`** *(₹300 if Starter)* |
| **Start Date** | Turn **ON** on **Day 10–11** (once your Custom Audiences have collected 1,000+ people) — or leave paused until then |
| **Custom Audiences (Include)** | Add all 4: `TA_Web_Visitors_30D`, `TA_Video_50Pct_30D`, `TA_Page_Engagers_30D`, `TA_Form_Opened_NotSubmitted_30D` |
| **Custom Audiences (Exclude)** | Click **Exclude** → Add `TA_Form_Submitted_14D` *(stops paying to show ads to people who already submitted a lead!)* |
| **Locations** | `Maharashtra` *(keep broad — Custom Audience already handles targeting)* |
| **Age** | `25` to `55` |
| **Detailed targeting** | Leave **COMPLETELY BLANK** *(never add interests on top of a retargeting audience!)* |
| **Placements** | Manual → `Facebook Feed`, `Instagram Feed`, `Facebook Stories`, `Instagram Stories`, `Facebook Reels`, `Instagram Reels` |

#### Ad 2B-1 & Ad 2B-2 WhatsApp Message Template Setup
1. Inside Ad 2B-1 (`Ad2B_1_TrustLegacy_WhatsApp`), scroll to **Message Template → Click `Create`**.
2. **Greeting:** `Hi {{user_first_name}}! Welcome to Techton Akhand, Vasai East. How can we help you today?`
3. **Frequently Asked Questions (Quick-Reply Buttons):**
   - Q1: `Share 1 BHK (₹39.99L*) Floor Plans & Brochure`
   - Q2: `Share 2 BHK (₹62.99L*) Floor Plans & Brochure`
   - Q3: `Book a Guided Site Visit this Weekend`
4. Click **Save and Finish**.
5. Upload `public/assets/renders/render-elevation-night.jpg` + paste **Ad 2B-1** copy from `FACEBOOK_ADS_STRATEGY.md`.
6. Duplicate Ad 2B-1 → Rename to `Ad2B_2_WeekendSiteVisit_WhatsApp` → Swap image to `public/assets/renders/render-grand-lobby.jpg` + paste **Ad 2B-2** copy.
7. Click **Publish** on Campaign 2!

---

## Phase 6: Lead Retrieval, Real-Time Alerts & Pre-Publish QA

### Step 6.1 — How to Receive Instant Form Leads Immediately (Zero Delay)
Meta does **not** email you Instant Form leads by default. Set up one of these on Day 1:
1. **Free Built-In Method:** Install the **Meta Business Suite** app on your sales phone → Turn on **Lead notifications** → Access leads anytime at **`https://business.facebook.com/latest/leads_center`**.
2. **Automated Google Sheet + Email/WhatsApp Alert (Recommended):** Connect your Facebook Lead Form (`TA_LeadForm_HigherIntent_v1`) to a Google Sheet using **Make.com** (free tier: 1,000 ops/mo) or **Pabbly Connect**, and forward every new row immediately to `bombaysites@gmail.com` and your sales team's WhatsApp.

### Step 6.2 — Final 10-Point Pre-Publish QA Check
- [ ] Facebook Page has Profile Pic, Cover Photo, About with MahaRERA, WhatsApp CTA, and 5 seed posts.
- [ ] Ad Account currency is `INR` and timezone is `Asia/Kolkata`.
- [ ] Meta Pixel fires `PageView`, `Lead`, and `Contact` on `akhandelite.in`.
- [ ] Campaign 1 has **CBO = ON**, Ad Set min spend limits set, and **Manual Placements** (Audience Network **OFF**).
- [ ] Instant Form is set to **`Higher Intent`** with 3 qualifying questions.
- [ ] **Multi-advertiser ads** is **UNCHECKED** on every ad.
- [ ] Advantage+ Creative **Music / Templates / 3D / Text Improvements** are **OFF**.
- [ ] MahaRERA numbers & `*T&C Apply` appear in every ad.
- [ ] Campaign 2 has **CBO = OFF (ABO)**, and Ad Set 2B excludes `TA_Form_Submitted_14D`.
- [ ] Sales desk (`+91 81800 29929`) is briefed on the **5-minute call + WhatsApp brochure SLA**.
