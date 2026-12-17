import { useEffect, useRef } from "react";

export const CALLBACK_FORM_ID = "callback-form";

/** Smoothly scrolls to the service page callback form and focuses its first field. */
export function scrollToCallbackForm() {
  const el = document.getElementById(CALLBACK_FORM_ID);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "center" });
  window.setTimeout(() => {
    el.querySelector<HTMLInputElement>("input:not([tabindex='-1'])")?.focus({ preventScroll: true });
  }, 600);
}

/**
 * Returns a ref; when the element mounts outside the visible screen it is scrolled into view.
 * Used for form success messages: a long form shrinks to a short message and would
 * otherwise end up above the screen on mobile, so the customer never sees it.
 */
export function useRevealOnMount<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof el.getBoundingClientRect !== "function") return;
    const { top, bottom } = el.getBoundingClientRect();
    if (top < 0 || bottom > window.innerHeight) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, []);
  return ref;
}
