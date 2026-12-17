import { useEffect } from "react";
import { SITE } from "../config/site";

export interface PageMeta {
  /** Page title without the brand; " | E-Filing Cart" is added. Omit for the full default title. */
  title?: string;
  description: string;
  /** Path for the canonical URL, e.g. "/gst/gst-registration". Ignored when noindex is true. */
  path: string;
  /** Use on 404 and other pages that must not appear in search results. */
  noindex?: boolean;
}

export const DEFAULT_TITLE =
  "E-Filing Cart - Company Registration, GST, Trademark & Compliance Services in India";

export const pageTitle = (title?: string) => (title ? `${title} | ${SITE.name}` : DEFAULT_TITLE);

export const canonicalUrl = (path: string) => `${SITE.url}${path === "/" ? "/" : path.replace(/\/+$/, "")}`;

/**
 * Finds the single head element matching `selector`, creating it if missing.
 * Updating in place (instead of appending) keeps exactly one of each tag,
 * including the static fallbacks written in index.html.
 */
function upsert(selector: string, create: () => HTMLElement): HTMLElement {
  const matches = document.head.querySelectorAll<HTMLElement>(selector);
  matches.forEach((el, i) => i > 0 && el.remove());
  if (matches[0]) return matches[0];
  const el = create();
  document.head.appendChild(el);
  return el;
}

const setMeta = (attr: "name" | "property", key: string, content: string) =>
  upsert(`meta[${attr}="${key}"]`, () => {
    const m = document.createElement("meta");
    m.setAttribute(attr, key);
    return m;
  }).setAttribute("content", content);

/** Applies title, description, canonical, Open Graph, Twitter and robots tags to the document head. */
export function applyPageMeta({ title, description, path, noindex = false }: PageMeta) {
  const fullTitle = pageTitle(title);
  const url = canonicalUrl(path);

  document.title = fullTitle;
  setMeta("name", "description", description);
  setMeta("name", "robots", noindex ? "noindex, follow" : "index, follow");
  setMeta("property", "og:title", fullTitle);
  setMeta("property", "og:description", description);
  setMeta("property", "og:url", url);
  setMeta("name", "twitter:title", fullTitle);
  setMeta("name", "twitter:description", description);

  const canonicalSelector = 'link[rel="canonical"]';
  if (noindex) {
    // A page that should not be indexed must not claim a canonical URL.
    document.head.querySelectorAll(canonicalSelector).forEach((el) => el.remove());
  } else {
    upsert(canonicalSelector, () => {
      const l = document.createElement("link");
      l.setAttribute("rel", "canonical");
      return l;
    }).setAttribute("href", url);
  }
}

/** Sets this page's head tags; re-applies when any value changes. */
export function usePageMeta(meta: PageMeta) {
  const { title, description, path, noindex } = meta;
  useEffect(() => {
    applyPageMeta({ title, description, path, noindex });
  }, [title, description, path, noindex]);
}
