import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/** Scroll offsets recorded per URL, so returning to a page lands where you left. */
const positions = new Map<string, number>();

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Moves the viewport without animation, whatever the stylesheet asks for. */
function jumpTo(top: number) {
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  window.scrollTo(0, top);
  root.style.scrollBehavior = previous;
}

type ScrollState = { restore?: boolean } | null;

/**
 * Keeps scroll honest across client-side navigation:
 *
 * - a new page starts at the top (and takes focus, so screen readers follow);
 * - browser back / forward restores the offset it was left at;
 * - a link that asks to `restore` (a detail view's back link) does the same;
 * - an in-page hash scrolls to its target instead;
 * - changing only the query string (the Projects filter) never moves the page.
 */
export default function ScrollManager() {
  const location = useLocation();
  const { pathname, search, hash } = location;
  const navigationType = useNavigationType();
  const key = pathname + search;
  const keyRef = useRef(key);
  const previousPath = useRef(pathname);
  // A programmatic jump must not be mistaken for the reader scrolling, or the
  // reset to the top of a new page would overwrite where the old page sat.
  const settling = useRef(false);

  useEffect(() => {
    keyRef.current = key;
  }, [key]);

  useEffect(() => {
    const record = () => {
      if (settling.current) return;
      positions.set(keyRef.current, window.scrollY);
    };
    window.addEventListener("scroll", record, { passive: true });
    return () => window.removeEventListener("scroll", record);
  }, []);

  useEffect(() => {
    if (!settling.current) return;
    const timer = window.setTimeout(() => {
      settling.current = false;
    }, 160);
    return () => window.clearTimeout(timer);
  }, [key]);

  useLayoutEffect(() => {
    const pathChanged = previousPath.current !== pathname;
    previousPath.current = pathname;

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        settling.current = true;
        target.scrollIntoView({
          behavior: prefersReducedMotion() ? "auto" : "smooth",
          block: "start",
        });
        return;
      }
    }

    if (!pathChanged) return;

    const saved = positions.get(key);
    const restore = navigationType === "POP" || Boolean((location.state as ScrollState)?.restore);
    settling.current = true;
    // A new page should already be at the top when it paints, not glide there,
    // so the document's smooth-scroll rule is lifted for this one jump.
    jumpTo(restore && saved !== undefined ? saved : 0);

    const main = document.getElementById("main");
    if (main) main.focus({ preventScroll: true });
  }, [pathname, search, hash, key, navigationType, location.state]);

  return null;
}
