"use client";

import { useEffect } from "react";

/**
 * Lightweight replacement for AOS. Renders nothing — on mount it wires a single
 * IntersectionObserver to every `.reveal` element rendered on the server and adds
 * `is-visible` (which triggers a CSS opacity/transform transition) as each scrolls
 * into view. Reveals once, then unobserves. No scroll listeners, no layout reads.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal:not(.is-visible)")
    );
    if (els.length === 0) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion || typeof IntersectionObserver === "undefined") {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries, observer) => {
        // Stagger items that enter together, in top-to-bottom order.
        const showing = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        showing.forEach((entry, i) => {
          const el = entry.target as HTMLElement;
          el.style.transitionDelay = `${Math.min(i, 6) * 70}ms`;
          el.classList.add("is-visible");
          observer.unobserve(el);
        });
      },
      { root: null, rootMargin: "0px 0px -10% 0px", threshold: 0 }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
