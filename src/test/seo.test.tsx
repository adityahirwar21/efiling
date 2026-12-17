// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { render, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AppShell } from "../App";
import { categories } from "../data/services";
import { blogPosts } from "../data/blogs";

const SITE_URL = "https://www.efilingcart.com";

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppShell />
    </MemoryRouter>,
  );

const head = () => ({
  title: document.title,
  canonicals: [...document.head.querySelectorAll('link[rel="canonical"]')].map((l) => l.getAttribute("href")),
  descriptions: document.head.querySelectorAll('meta[name="description"]').length,
  description: document.head.querySelector('meta[name="description"]')?.getAttribute("content"),
  ogUrls: [...document.head.querySelectorAll('meta[property="og:url"]')].map((m) => m.getAttribute("content")),
  ogTitles: document.head.querySelectorAll('meta[property="og:title"]').length,
  robots: [...document.head.querySelectorAll('meta[name="robots"]')].map((m) => m.getAttribute("content")),
});

const service = categories[0].services[0];
const pages: { path: string; title: RegExp }[] = [
  { path: "/", title: /^E-Filing Cart - Company Registration/ },
  { path: "/about", title: /^About Us \| E-Filing Cart$/ },
  { path: "/contact", title: /^Contact Us \| E-Filing Cart$/ },
  { path: "/careers", title: /^Careers \| E-Filing Cart$/ },
  { path: "/start-business", title: /^Start Your Business \| E-Filing Cart$/ },
  { path: "/blog", title: /^Blog \| E-Filing Cart$/ },
  { path: `/blog/${blogPosts[0].id}`, title: new RegExp(`^${blogPosts[0].title.slice(0, 20)}`) },
  { path: "/privacy", title: /^Privacy Policy \| E-Filing Cart$/ },
  { path: "/terms", title: /^Terms of Service \| E-Filing Cart$/ },
  { path: "/refund", title: /^Refund Policy \| E-Filing Cart$/ },
  { path: "/gst", title: /^GST Services \| E-Filing Cart$/ },
  { path: `/${categories[0].id}/${service.id}`, title: new RegExp(`^${service.name} \\| E-Filing Cart$`) },
  { path: "/gst/gst-registration", title: /^GST Registration \| E-Filing Cart$/ },
];

describe("per-page SEO tags", () => {
  it("index.html has no hard-coded canonical or og:url (they are set per page)", () => {
    const html = readFileSync("index.html", "utf8");
    expect(html).not.toMatch(/<link[^>]+rel="canonical"/);
    expect(html).not.toMatch(/property="og:url"/);
  });

  it.each(pages)("$path has its own title, description, canonical and og:url", async ({ path, title }) => {
    const { unmount } = renderAt(path);
    await waitFor(() => expect(document.title).toMatch(title));
    const h = head();
    const expectedUrl = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
    expect(h.canonicals).toEqual([expectedUrl]);
    expect(h.ogUrls).toEqual([expectedUrl]);
    expect(h.descriptions).toBe(1);
    expect(h.description?.length).toBeGreaterThan(40);
    expect(h.ogTitles).toBe(1);
    expect(h.robots).toEqual(["index, follow"]);
    unmount();
  });

  it("gives different pages different titles and descriptions", async () => {
    const seen = new Map<string, string>();
    for (const { path } of pages) {
      const { unmount } = renderAt(path);
      await waitFor(() => expect(head().canonicals[0]).toContain(path === "/" ? SITE_URL : path));
      const key = `${document.title}|${head().description}`;
      expect(seen.has(key), `${path} duplicates ${seen.get(key)}`).toBe(false);
      seen.set(key, path);
      unmount();
    }
  });

  it.each(["/no-such-page", "/gst/no-such-service", "/blog/999", "/a/b/c"])(
    "%s is a 404 with noindex and no canonical",
    async (path) => {
      const { unmount } = renderAt(path);
      await waitFor(() => expect(document.title).toBe("Page Not Found | E-Filing Cart"));
      const h = head();
      expect(h.robots).toEqual(["noindex, follow"]);
      expect(h.canonicals).toEqual([]);
      unmount();

      // Visiting a normal page afterwards restores indexing and a canonical
      const next = renderAt("/about");
      await waitFor(() => expect(head().robots).toEqual(["index, follow"]));
      expect(head().canonicals).toEqual([`${SITE_URL}/about`]);
      next.unmount();
    },
  );
});
