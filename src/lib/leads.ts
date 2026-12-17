import { SITE } from "../config/site";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

/**
 * Normalises an Indian mobile number to 10 digits, or returns null if invalid.
 * Accepts optional +91 / 91 / 0 prefix, spaces and dashes.
 * Indian mobile numbers are 10 digits starting with 6, 7, 8 or 9.
 */
export function normalizeIndianMobile(input: string): string | null {
  let digits = input.replace(/[\s\-().]/g, "");
  if (digits.startsWith("+")) digits = digits.slice(1);
  if (!/^\d+$/.test(digits)) return null;
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

export function isValidEmail(input: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.trim());
}

export interface LeadInput {
  /** Shown as the email subject, e.g. "Callback request – GST Registration" */
  subject: string;
  name: string;
  phone: string;
  email?: string;
  /** Any extra details, sent as-is to the inbox */
  fields?: Record<string, string>;
  /** Honeypot value; real users leave it empty */
  botcheck?: string;
}

export interface LeadResult {
  ok: boolean;
  /** User-facing message when ok is false */
  error?: string;
}

/** Builds the JSON body Web3Forms expects. Exported for tests. */
export function buildLeadPayload(input: LeadInput): Record<string, string | boolean> {
  const payload: Record<string, string | boolean> = {
    access_key: SITE.web3formsKey,
    subject: input.subject,
    from_name: "E-Filing Cart Website",
    name: input.name.trim(),
    phone: input.phone,
    ...input.fields,
    botcheck: Boolean(input.botcheck),
  };
  const email = input.email?.trim();
  // Web3Forms uses "email" as the reply-to address
  if (email) payload.email = email;
  return payload;
}

/** Sends a lead to the inbox through Web3Forms. Never throws. */
export async function submitLead(input: LeadInput): Promise<LeadResult> {
  try {
    const res = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(buildLeadPayload(input)),
    });
    const json = await res.json().catch(() => null);
    if (res.ok && json?.success) return { ok: true };
    if (res.status === 429) {
      return { ok: false, error: "Too many requests. Please try again later or call us." };
    }
    const message = json?.message ?? json?.body?.message;
    console.error("Lead submission failed", res.status, message);
    return { ok: false, error: "Something went wrong. Please try again or call us." };
  } catch (err) {
    console.error("Lead submission error", err);
    return { ok: false, error: "Network error. Please check your connection and try again." };
  }
}
