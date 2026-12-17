import { afterEach, describe, expect, it, vi } from "vitest";
import { buildLeadPayload, isValidEmail, normalizeIndianMobile, submitLead } from "./leads";
import { SITE } from "../config/site";

describe("Web3Forms key", () => {
  it("is the key created for info@efilingcart.com", () => {
    expect(SITE.web3formsKey).toBe("d0bbc518-158f-486f-b92b-2a53f85f4ca9");
  });
});

describe("normalizeIndianMobile", () => {
  it.each([
    ["9826765899", "9826765899"],
    ["98267 65899", "9826765899"],
    ["+91 98267 65899", "9826765899"],
    ["+91-98267-65899", "9826765899"],
    ["919826765899", "9826765899"],
    ["09826765899", "9826765899"],
    ["6000000000", "6000000000"],
  ])("accepts %s", (input, expected) => {
    expect(normalizeIndianMobile(input)).toBe(expected);
  });

  it.each([
    "",
    "12345",
    "5826765899", // Indian mobiles start with 6-9
    "98267658990", // 11 digits without leading 0
    "982676589", // 9 digits
    "98267abc99",
    "+1 9826765899",
  ])("rejects %s", (input) => {
    expect(normalizeIndianMobile(input)).toBeNull();
  });
});

describe("isValidEmail", () => {
  it("accepts a normal address", () => expect(isValidEmail("name@example.com")).toBe(true));
  it("rejects missing domain", () => expect(isValidEmail("name@")).toBe(false));
  it("rejects spaces", () => expect(isValidEmail("na me@example.com")).toBe(false));
});

describe("buildLeadPayload", () => {
  it("includes the access key, subject, service fields and honeypot flag", () => {
    const payload = buildLeadPayload({
      subject: "Callback request – GST Registration",
      name: "  Asha Patel ",
      phone: "9826765899",
      fields: { service: "GST Registration", page_url: "https://www.efilingcart.com/gst/gst-registration" },
    });
    expect(payload).toMatchObject({
      access_key: SITE.web3formsKey,
      subject: "Callback request – GST Registration",
      name: "Asha Patel",
      phone: "9826765899",
      service: "GST Registration",
      page_url: "https://www.efilingcart.com/gst/gst-registration",
      botcheck: false,
    });
    expect(payload).not.toHaveProperty("email");
  });

  it("adds email (used as reply-to) only when given", () => {
    const payload = buildLeadPayload({ subject: "s", name: "A B", phone: "9826765899", email: " a@b.co " });
    expect(payload.email).toBe("a@b.co");
  });

  it("marks botcheck when the honeypot is filled", () => {
    const payload = buildLeadPayload({ subject: "s", name: "A B", phone: "9826765899", botcheck: "spam" });
    expect(payload.botcheck).toBe(true);
  });
});

describe("submitLead", () => {
  afterEach(() => vi.unstubAllGlobals());

  const input = { subject: "s", name: "A B", phone: "9826765899" };

  it("returns ok when Web3Forms reports success", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ success: true, message: "Email sent successfully!" }), { status: 200 }),
    );
    vi.stubGlobal("fetch", fetchMock);

    await expect(submitLead(input)).resolves.toEqual({ ok: true });
    const [url, options] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.web3forms.com/submit");
    expect(options.method).toBe("POST");
    expect(options.headers["Content-Type"]).toBe("application/json");
    expect(JSON.parse(options.body).access_key).toBe(SITE.web3formsKey);
  });

  it("returns an error when Web3Forms rejects the request", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ success: false, body: { message: "Invalid key" } }), { status: 400 }),
    ));
    vi.spyOn(console, "error").mockImplementation(() => {});
    const result = await submitLead(input);
    expect(result.ok).toBe(false);
    expect(result.error).toBeTruthy();
  });

  it("returns a rate-limit message on 429", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ success: false, message: "Too many requests" }), { status: 429 }),
    ));
    const result = await submitLead(input);
    expect(result).toEqual({ ok: false, error: expect.stringMatching(/too many requests/i) });
  });

  it("never throws on a network failure", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));
    vi.spyOn(console, "error").mockImplementation(() => {});
    const result = await submitLead(input);
    expect(result.ok).toBe(false);
    expect(result.error).toMatch(/network/i);
  });
});
