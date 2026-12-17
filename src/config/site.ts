// Single source of truth for business contact details shown across the site.
// Change a value here and every page picks it up.

export const SITE = {
  name: "E-Filing Cart",
  url: "https://www.efilingcart.com",
  email: "info@efilingcart.com",
  phoneDisplay: "+91 98267 65899",
  phoneE164: "+919826765899",
  // WhatsApp number in international format without "+" (used in wa.me links)
  whatsappNumber: "919826765899",
  hours: [
    { days: "Monday – Friday", short: "Mon–Fri", time: "9:00 AM – 7:00 PM", shortTime: "9 AM–7 PM" },
    { days: "Saturday", short: "Sat", time: "10:00 AM – 4:00 PM", shortTime: "10 AM–4 PM" },
    { days: "Sunday", short: "Sun", time: "Closed", shortTime: "Closed" },
  ],
  offices: [
    { city: "Jabalpur", address: ["Madan Mahal, Jabalpur,", "Madhya Pradesh – 482001"] },
    { city: "Indore", address: ["Scheme 78, Vijay Nagar, Indore,", "Madhya Pradesh – 452010"] },
  ],
  // Web3Forms access key. Web3Forms documents this key as public and safe in
  // browser code (https://docs.web3forms.com/getting-started/faq), so it is not a secret.
  // This is the ONLY place the key lives; every form sends through src/lib/leads.ts.
  // TODO before going live: replace with the key created for info@efilingcart.com (see OWNER_TODO.md).
  web3formsKey: "d2477a59-483e-4eab-bc85-694906cecff1",
} as const;

/** "Mon–Fri 9 AM–7 PM · Sat 10 AM–4 PM" */
export const OFFICE_HOURS_SHORT = SITE.hours
  .filter((h) => h.time !== "Closed")
  .map((h) => `${h.short} ${h.shortTime}`)
  .join(" · ");

export const telLink = `tel:${SITE.phoneE164}`;
export const mailLink = (subject?: string) =>
  `mailto:${SITE.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

export const whatsappLink = (message: string) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
