"use client";

import { useEffect, useRef } from "react";

/**
 * Attaches an IntersectionObserver that flips data-reveal to "visible"
 * once an element scrolls into view. Pure CSS handles the transition
 * (see globals.css), and prefers-reduced-motion disables it entirely.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.setAttribute("data-reveal", "visible");
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    node.setAttribute("data-reveal", "");
    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return ref;
}
