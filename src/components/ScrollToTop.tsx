import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Scrolls to the top on every page change, unless the URL points to an #anchor. */
export const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};
