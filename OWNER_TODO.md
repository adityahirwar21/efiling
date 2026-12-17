# Owner to-do list

> **Done:** the Web3Forms key is now the one created for info@efilingcart.com. It lives in one place only: `web3formsKey` in `src/config/site.ts`. Every form (service callback, `/start-business`, contact) sends through it.
> Test enquiries from all three forms reach info@efilingcart.com (confirmed by the owner).

Things only the owner can confirm. Nothing here has been guessed. Items marked **Hidden** are removed from the live site until you give a true, provable value. Items marked **Still shown** are on the site now and need your check.

When you confirm an item, tell the developer the true value (and where the proof is), and it can be put back.

---

## 1. Before going live (must do)

- [x] **Legal pages read by the owner** before go-live: `/privacy`, `/terms`, `/refund`. Only the brand name and email were changed by the developer. A lawyer should still review the privacy policy (see the DPDP Act note in the plan).
- [ ] **Terms of Service says disputes go to "the courts in Bangalore"**, but your offices are in Jabalpur and Indore. Ask your lawyer which city should be named. The developer has not changed legal text.
- [x] **Test enquiries from all three forms reach info@efilingcart.com** (confirmed by the owner).
- [x] **Replace the Web3Forms key** in `src/config/site.ts` with the key created for info@efilingcart.com.
- [ ] Make sure someone checks info@efilingcart.com during office hours.

## 2. Numbers and claims (Hidden)

All of these were removed because none can be proved yet.

| Claim that was on the site | Where it was |
|---|---|
| "Trusted by 1,000+ founders & businesses" | Home page hero |
| "Why 1,000+ Businesses Trust E-Filing Cart" (now "Why Businesses Choose E-Filing Cart") | Home page, trust bar |
| "Join thousands of businesses…" and "thousands rely on…" | Home page hero, stats section |
| "Trusted by 5,000+ Businesses Across India" | Testimonials section |
| "Trusted by 10,000+ Businesses" | Every service page (top badge) |
| "4.9/5 Rating, From 5,000+ reviews", with 3 stock photos | Every service page |
| Whole stats section: 1,20,000+ documents, 1,800+ businesses, ₹480 Cr+ value managed, 800+ founders, 95,000+ returns filed | Home page |
| 1,000+ businesses registered, 95% customer satisfaction, 98% on-time filing, 24×7 support | Home page, "Why E-Filing Cart" panel |
| "Get your certificates digitally in 3 days" (it contradicted the 7–10 working days in the FAQ) | Every service page, process step 4 |
| "Average completion time: 12–14 business days" | Every service page |
| "Used by 500+ users today" and "Last updated: February 2026" | Every service page, FAQ section |
| "available 24/7" (now shows the real office hours) | Every service page FAQ, About page |
| "98% compliance score" | Compliance calendar (the component is not used on any page yet) |
| About page stats: 99.9% AI filing precision, 50+ expert professionals, 10x faster processing, 2M+ secure data points (now shows facts taken from the site data: number of services, categories, offices, lowest price) | About page |
| "Join 100+ misfits… to empower 1M founders" | Careers page |
| "94% employee retention rate" | Careers page |
| "Response within 15 minutes" (now "We'll call you back during office hours") | Every service page, callback form |
| "Upload these digital copies to our secure dashboard… within 24 hours" (there is no dashboard; now says our team will call to explain how to send documents) | Every service page, documents section |
| "100% Refund Policy" (it contradicted the refund policy, which says the refund depends on the stage of work; now just links to the Refund Policy) | Every service page, pricing card |

**Questions for you:** How many clients have you served? How many returns have you filed? Do you have Google reviews, and what is the real rating and count? Can you show proof for each?

## 3. Testimonials and client logos (Hidden)

- [ ] **Testimonials:** 12 named quotes (Amit Verma, Neha Kulkarni, …) with random stock photos from picsum.photos. Are these real clients? Do you have their written permission to show their name and quote? Real photos?
- [ ] **Client logos:** 9 logos named "CloudScale", "DataNexus", "BioGen", "EcoSmart", "FinLeap" (five times). These look like placeholders. Are any of them real clients who agreed to be shown?

The code for both sections is kept, so they can be switched back on quickly once confirmed.

## 4. Still shown: please confirm

**Service promises**
- [ ] "Our team typically responds within 2–12 hours" (contact page) and "Fast response guaranteed" (contact page, email).
- [ ] "Takes only 10–15 minutes to begin" (home page, start business section).

**Home page wording**
- [ ] The headline "India's Trusted Online Legal, Tax & Compliance Services Platform" and the badge "Trusted Legal & Tax Compliance Platform" are claims too. Keep, or reword without "trusted"?

**Prices**
- [ ] Each service shows a "market rate" struck through, a "Save ₹…" badge and "Best Value Guaranteed". Where do the market rates come from? Can you back up "guaranteed"?
- [ ] Do the listed prices include GST? Do they include government fees? The pricing card says "Inclusive of all professional fees" and "Government fee facilitation included".

**About page**
- [ ] Founder quote and name "Hitesh Ahuja, Founder & CEO". Is this correct?
- [ ] "AI-Powered Compliance Platform", "Custom AI Models", "bank-level encryption", "real-time dashboards". Are these true today?

**Careers page**: now says "We have no open positions right now. Send your CV to info@efilingcart.com." The following are **Hidden** until confirmed:
- The 4 job listings with salaries: Senior GST Expert (₹12L–₹18L), Full Stack Developer (₹15L–₹25L), BDM – Enterprise (₹10L + incentives), Customer Success (₹6L–₹9L).
- All 6 perks: zero-deductible insurance, bi-annual appraisals, ₹50k learning budget, flexible hybrid work, 1 month "work from mountains", ESOPs.
- The careers FAQ: "3-stage interview process", "hubs in Bangalore and Mumbai", and the tech stack answer.
- "the most impactful legal-tech team in Asia".
- [ ] When you have a real opening, send the title, location, type and (optionally) salary, and it can be added back.

**Other**
- [ ] Social media links in the footer: facebook.com/efilingcart, instagram.com/efilingcart, linkedin.com/company/efilingcart, twitter.com/efilingcart. Do these accounts exist and belong to you?
- [ ] Blog posts: author names, dates and stock images. Are the authors real people on your team?
- [ ] Office addresses only show the area (Madan Mahal, Jabalpur; Scheme 78, Vijay Nagar, Indore). Do you want the full street address shown?

## 5. Housekeeping

- [ ] `src/assets/download.htm` is a saved copy of another website (a Wix page). It is not used. Can it be deleted?
- [ ] `src/assets/client-logos.psd` (about 20 MB design file) should not be in the code repository. Can it be moved out?
- [ ] Newsletter signup is hidden until Phase 2. Decide which email tool to use then.
