// Browser APIs that jsdom does not provide but the site (and motion) use.
import { afterEach, vi } from "vitest";

if (typeof window !== "undefined") {
  class MockIntersectionObserver {
    constructor(private cb: IntersectionObserverCallback) {}
    observe(target: Element) {
      // Report every element as visible so scroll-in animations complete.
      this.cb([{ isIntersecting: true, target, intersectionRatio: 1 } as IntersectionObserverEntry], this as never);
    }
    unobserve() {}
    disconnect() {}
    takeRecords() { return []; }
  }
  window.IntersectionObserver = MockIntersectionObserver as never;
  window.scrollTo = vi.fn() as never;
  Element.prototype.scrollIntoView = vi.fn();
  window.matchMedia ??= ((query: string) => ({
    matches: false, media: query, onchange: null,
    addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent: () => false,
  })) as never;

  const { cleanup } = await import("@testing-library/react");
  afterEach(() => cleanup());
}
