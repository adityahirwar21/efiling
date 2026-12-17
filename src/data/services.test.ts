import { describe, expect, it } from "vitest";
import { categories } from "./services";

const allServices = categories.flatMap((c) => c.services.map((s) => ({ category: c.id, ...s })));

describe("service data", () => {
  it("has 106 services in 7 categories", () => {
    expect(categories).toHaveLength(7);
    expect(allServices).toHaveLength(106);
  });

  it("has unique service ids within each category (so every URL is unique)", () => {
    for (const c of categories) {
      const ids = c.services.map((s) => s.id);
      expect(new Set(ids).size, `duplicate id in ${c.id}`).toBe(ids.length);
    }
  });

  it("gives every service a name, price and at least one FAQ", () => {
    for (const s of allServices) {
      expect(s.name, s.id).toBeTruthy();
      expect(s.pricing.ourPrice, s.id).toBeGreaterThan(0);
      expect(s.faqs.length, s.id).toBeGreaterThan(0);
    }
  });

  it("keeps existing URLs such as /gst/gst-registration", () => {
    expect(allServices.some((s) => s.category === "gst" && s.id === "gst-registration")).toBe(true);
  });
});
