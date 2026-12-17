# E-Filing Cart: build plan for Claude Code

You are the lead engineer on this project. Read this whole file before doing anything. It describes the business, what is broken today, what to build, and in what order.

## Working rules

1. **One phase at a time.** Finish a phase, show me how to test it, then stop and wait for me to say "approved" before starting the next one.
2. **Plan first.** At the start of each phase, read the relevant code, give me a short plan and list the files you will touch. Start coding after I agree.
3. **Work on a git branch per phase.** Never push to `main`, deploy to production or change DNS without asking me.
4. **Protect my uncommitted work.** `git status` shows about 45 modified files. Many are probably line-ending changes only, but some are real edits. Before anything else, show me what really changed and ask whether to commit it.
5. **Keep the current look.** Same logo, brand colours, fonts and general layout, unless I ask for a redesign.
6. **Keep existing URLs working**, for example `/gst/gst-registration`.
7. **Never invent business facts.** No made-up reviews, ratings, client counts, staff names, prices, government fees or legal deadlines. Where something is missing, leave a clear placeholder and add it to a file called `OWNER_TODO.md`.
8. **Secrets go in `.env.local` and Vercel environment variables only.** Keep `.env.example` up to date with empty values. Tell me which account each key comes from and let me enter it myself.
9. **Use current stable versions** and check the official docs for any API you integrate (WhatsApp, Razorpay, Google). Do not rely on memory for API details.
10. I am not an expert developer. Explain things in simple language, Hinglish is fine. Code, comments and commit messages stay in English.
11. Before calling a phase done: type check, lint, build and tests pass, and you have checked the pages at mobile and desktop widths.

## The business

E-Filing Cart (efilingcart.com) sells company registration, GST, trademark, income tax, MCA/ROC and compliance services across India. Offices are in Jabalpur and Indore. Experts do the actual filing; the website's job is to bring leads and keep clients coming back.

- 106 services in 7 categories: Startup (10), Registrations (25), Trademark (17), GST (10), Income Tax (10), MCA (21), Compliance (13)
- Listed prices from ₹999 to ₹29,999
- Contact on site: +91 98267 65899, info@efilingcart.com, WhatsApp on the same number

There are two kinds of sale, and the system must support both:

- **One-time work:** registrations, trademark, licences, notices.
- **Recurring work:** GST returns, TDS, ITR, annual ROC filing, payroll, bookkeeping. This is where reminders and automatic renewals bring repeat income.

## The code today

- React 19, Vite 6, TypeScript, Tailwind CSS 4, React Router 7, hosted on Vercel
- No backend, no database, no login, no analytics
- Content is hardcoded: services in `src/data/services.ts`, blogs in `src/data/blogs.ts`, jobs inside `src/components/CareersPage.tsx`, testimonials inside `src/components/Testimonials.tsx`

### Problems already confirmed

| # | Problem | Where |
|---|---|---|
| 1 | Opening or refreshing any page other than the home page gives a **404** on the live site. Ads, Google results and shared links to inner pages all fail. | No SPA rewrite on Vercel |
| 2 | The "Request a Callback" form on every service page **sends nothing**. It calls `preventDefault()` and stops, so those leads are lost. | `components/service/ServiceHero.tsx` |
| 3 | "Start Registration" and "Get Started Now" buttons do nothing. | `ServiceHero.tsx`, `ServicePricing.tsx` |
| 4 | The main home page button goes to `/start-business`, which does not exist. | `HomePage.tsx`, `StartBusinessSection.tsx` |
| 5 | "View all services" goes to `/gst`, `/startup` and so on, which show "Service Not Found". | `Navbar.tsx`, `ServicePage.tsx` |
| 6 | The newsletter form saves nothing. Footer links for Blog and Careers point to `#`. | `Footer.tsx` |
| 7 | Buttons on Careers and About, and the blog share buttons, do nothing. | `CareersPage.tsx`, `AboutPage.tsx`, `BlogPostPage.tsx` |
| 8 | Another brand name, **1XFILING**, and its email addresses appear in the legal pages, careers page and blogs. The refund policy tells customers to write to `support@1xfiling.com`. | `LegalPages.tsx`, `CareersPage.tsx`, `blogs.ts`, `ComplianceCalendar.tsx` |
| 9 | Trust claims contradict each other: 1,000+, 1,800+, 5,000+ and 10,000+ businesses, plus "4.9/5 from 5,000+ reviews". "24×7 support" conflicts with the listed office hours. | `HomePage`, `StatsSection`, `Testimonials`, `ServiceHero`, `WhyEFilingCartSection` |
| 10 | `robots.txt`, `sitemap.xml`, `favicon.ico` and `og-image.jpg` are all 404. | No `public/` folder |
| 11 | Every page has the same title and description, and the content only appears after JavaScript runs. Weak for SEO. | `index.html` |
| 12 | Each service has only one FAQ and very little text. Blog images are random stock placeholders. | `services.ts`, `blogs.ts` |

---

## Phase 0: stop losing leads (existing Vite code)

Small fixes only. No framework change.

- Add a Vercel rewrite so that every route loads directly and on refresh.
- Make the callback form work: name, 10-digit Indian mobile with validation, optional email, and automatically the service name and page URL. Send it through the Web3Forms setup already used in `ContactPage.tsx`. Show success and error states, and block double submits.
- Make "Start Registration" and "Get Started Now" scroll to that form.
- Build a real category page for `/:categoryId` that lists its services with prices.
- Build `/start-business`: a short 3-step enquiry (what do you need, your business and city, contact details).
- Connect the newsletter form, or hide it until Phase 2.
- Fix the footer links and every button that does nothing.
- Make the phone and email clickable (`tel:` and `mailto:`). Show the WhatsApp button on all pages, with the service name in the message.
- Replace all 1XFILING text with E-Filing Cart. Ask me for the correct support email first.
- Add `robots.txt`, `sitemap.xml`, a favicon, a share image, and a proper 404 page.
- List every unverified number, review and rating in `OWNER_TODO.md` and ask me for the true values. Do not guess. Hide any claim I cannot prove.

**Done when:** every menu and footer link works when opened directly in a new tab, and a test enquiry from a service page reaches the inbox with the service name.

## Phase 1: proper foundation

- Move to **Next.js (App Router) with TypeScript**, staying on Vercel. Reason: 106 service pages and the blog need server-rendered HTML for SEO and fast ad landing pages, and we need a secure backend for leads and the admin panel. Reuse the existing components and styling.
- Use **Supabase** for the Postgres database, login and file storage. Choose the Mumbai region.
- Write the schema as migrations, and a seed script that imports all current services, FAQs and blogs. Check that 106 services were imported.
- Render public pages from the database with caching, and refresh them when an admin edits content.
- Give each page its own title, description, canonical URL and share image. Add structured data (Organization, Service, FAQ, Article, JobPosting, Breadcrumb) only where the page really shows that content.

### Tables (adjust if you see a better design, but explain why)

- **People:** `profiles` (role: owner, admin, sales, operations, content), `audit_log`
- **Content:** `service_categories`, `services`, `service_faqs`, `posts`, `post_categories`, `jobs`, `job_applications`, `testimonials`, `client_logos`, `site_settings`, `page_sections`, `media`, `redirects`
- **Sales:** `leads`, `lead_activities`, `tasks`, `newsletter_subscribers`, `consents`
- **Marketing:** `visitor_sessions`, `events`, `ad_spend`
- **Delivery:** `customers`, `orders`, `order_steps`, `documents`, `payments`, `invoices`
- **Automation:** `compliance_rules`, `customer_compliances`, `message_templates`, `message_log`, `automation_jobs`

**Done when:** the new site matches the old one visually, old URLs work, and "view source" on a service page shows the full text.

## Phase 2: leads, CRM and tracking

### Lead capture
- One shared lead API for all forms: service page, contact, start-business, newsletter, careers and landing pages.
- Validate on the server, rate limit, and add spam protection (Cloudflare Turnstile plus a honeypot).
- Save with each lead: service, page, first and last traffic source, `utm_*`, `gclid`, `gbraid`, `wbraid`, `fbclid`, referrer, device and city if available.
- If the same phone number comes back, add an activity to the existing lead instead of creating a duplicate.
- Track clicks on WhatsApp and phone buttons as events, since many customers will use those instead of a form.

### CRM in the admin panel (`/admin`)
- Pipeline: New, Contacted, Qualified, Quote sent, Won, Lost (reason required for Lost).
- Table and board views, search, filters by date, service, source and owner, CSV export.
- Lead page with a timeline, notes, follow-up date, assigned person, and one-click call, WhatsApp and email.
- Assign new leads automatically by service or in rotation.
- Highlight leads nobody has contacted within 15 minutes during working hours, because the site promises a response in that time.

### Visitor tracking
- Google Tag Manager, GA4 and Microsoft Clarity. Load analytics and ads tags according to the visitor's consent, using Google Consent Mode.
- Never send names, phone numbers, emails or document details in plain form to analytics tools or in URLs. Mask form fields in Clarity.
- Events: `view_service`, `start_form`, `generate_lead`, `click_whatsapp`, `click_call`, `begin_checkout`, `purchase`.

### Google Ads
- Conversions for form lead, call click, WhatsApp click and purchase.
- Enhanced conversions for leads. When a lead becomes Qualified or Won in the CRM, send that back to Google Ads, so ads are optimised for paying customers and not just form fills. Since June 2026 Google routes these uploads through the **Data Manager API**, so check the current docs before building.
- Landing pages at `/lp/[slug]`, editable in admin: one service, one price, one form, no menu distractions.
- For the dashboard, start with manual or CSV entry of daily ad spend. Add the Google Ads API later if I ask.
- Every landing page must clearly say that E-Filing Cart is a private company, **not a government website**, and show our professional fee separately from government fees.

**Done when:** a test visit with UTM parameters and a `gclid` creates a lead that shows the correct source in admin, and the conversion appears in Tag Assistant.

## Phase 3: admin dashboard and content management

Simple enough for a non-technical person, and usable on a phone.

- **Overview:** visitors, leads, conversion rate, won sales and revenue; leads by source, service and city; ad spend, cost per lead and cost per customer; overdue follow-ups; filings due soon. Date range and comparison with the previous period.
- **Services:** edit text, prices, government fee note, documents, steps, FAQs, SEO fields, order and visibility.
- **Blog:** rich text editor, images, categories, author, draft, schedule, publish, preview, SEO fields, related services. Sanitise the HTML.
- **Careers:** add and close jobs, receive applications with CV upload, move applicants through stages.
- **Website content:** home page banner, stats, testimonials, client logos, FAQs, legal pages, announcement bar, phone, email, addresses, office hours and social links. Each value is stored once and used everywhere, so numbers never contradict each other again.
- **Media library** with compression and alt text.
- **Redirects** manager.
- **Users and roles:** sales sees leads, operations sees orders and documents, content sees content. Only owner and admin see revenue, exports and settings.
- **Audit log:** who changed what and when, with the old and new values for prices and legal pages.

**Done when:** I can change a price, publish a blog, post a job and edit the home page banner without touching code.

## Phase 4: business automation

Build a small reliable job runner: scheduled jobs, retries, no duplicate sends, and a log visible in admin. Every automation can be switched on or off, and its message template edited, in admin. Include a test mode that sends only to my own number.

| When this happens | Do this automatically |
|---|---|
| New lead | WhatsApp and email to the customer with the document checklist for that service; alert the assigned salesperson |
| Lead not contacted in 15 minutes (working hours) | Remind the salesperson, then alert the manager |
| No reply from the lead | Follow up on day 1, 3 and 7, then stop. Stop at once if they reply or opt out |
| Quote sent | Send a payment link, and one reminder after 2 days |
| Payment received | Create customer and order, send invoice and document upload link, assign operations |
| Documents missing | Remind the customer every 2 days, up to 4 times |
| Order step changes | Tell the customer the new status |
| Order completed | Send the certificate securely, ask for a genuine Google review, suggest the next relevant service |
| Filing date approaching | Remind the client 15, 7, 3 and 1 days before, and create a task for the team |
| Yearly service due | Create a renewal lead 45 days before |
| Every morning | Summary to the owner: new leads, overdue follow-ups, payments, filings due |

Notes:
- Use the official **WhatsApp Business Platform** with approved templates and recorded opt-in. No unofficial WhatsApp tools, because they can get the number banned.
- Filing dates live in `compliance_rules` and are editable in admin. Extensions are common, so **a CA on our team must confirm the dates before reminders go out.** Do not hardcode them.
- Suggested next services, for example: company registration, then INC-20A, GST, bookkeeping, trademark.
- Optional: an AI helper that drafts replies and blog posts. A person must approve before anything is sent or published, and it must not receive customers' identity documents.

**Done when:** one test customer goes from enquiry to completed order in test mode, with every message logged once.

## Phase 5: payments and client portal

- **Razorpay** payment links and checkout. Trust a payment only after verifying the webhook signature on the server. Handle repeated webhooks safely.
- GST invoices with continuous numbering, HSN/SAC, and CGST+SGST or IGST based on place of supply. Our accountant must approve the format.
- Refund process that matches the refund policy page.
- Client login by phone or email OTP: order status, document upload, invoices, certificates and upcoming filing dates.
- Document checklist per service, with approve or reject and a reason.
- **Never ask for or store passwords or OTPs for the GST, Income Tax or MCA portals** through the website, forms or WhatsApp.

## Phase 6: growth

- Improve the 20 most important service pages first: who needs it, eligibility, documents, steps, timeline, our fee versus government fee, and 6 to 8 useful FAQs. A CA on our team checks the facts.
- City pages only for places we really serve, starting with Jabalpur and Indore, each with real local content. No mass-produced copies.
- Free tools that bring leads: GST calculator, HRA calculator, due date calendar, "which business type suits me" quiz.
- Referral program and a partner section for CAs and agents.
- Hindi version of the top pages.
- Weekly report by email. Search Console setup.

---

## Security and privacy (applies to every phase)

We handle PAN, Aadhaar, bank and company documents, so treat this as a top priority.

- Row Level Security on every Supabase table. The service role key is used only on the server.
- Two-factor login for all admin users. Check roles on the server, not only by hiding buttons.
- Documents go in a private bucket with short-lived signed links, limits on file type and size, and a log of who opened what. Never email or WhatsApp identity documents.
- Ask for Aadhaar only where the service requires it, and mask it on screen.
- Consent checkbox, not pre-ticked, with a clear notice on every form. Save when and to what the person agreed. Keep marketing consent separate.
- Plan for India's DPDP Act, whose main obligations start in May 2027: ways to withdraw consent, request a copy or deletion, retention periods, and a breach process. A lawyer should review the privacy policy.
- Daily database backups, with one tested restore. Error monitoring without personal data in the logs.

## Speed and quality targets

- Mobile Lighthouse scores of 90+ for SEO, accessibility and best practices, and 80+ for performance.
- Compress images. The hero background alone is about 1.1 MB, and `src/assets/client-logos.psd` (20 MB) should not be in the repo.
- Automated tests for lead submission, role permissions, payment webhooks and duplicate message protection.

## Questions for me (ask these before the phase that needs them)

1. Is 1XFILING our old name, a partner, or text copied from somewhere else?
2. What are the true numbers: clients served, returns filed, reviews and rating? Can I prove them?
3. Are the testimonials and client logos real, and do we have permission to show them?
4. Do prices include GST and government fees?
5. Are the jobs on the careers page real?
6. Who works in sales and operations, and who gets which leads?
7. Which accounts exist already: Google Ads, GA4, Tag Manager, Search Console, Meta Business, Razorpay, Supabase?
8. Which CA confirms due dates and checks content?

## Start here

Start with **Phase 0 only**. First show me what is uncommitted in git, then your short plan for Phase 0, then wait for my OK.
