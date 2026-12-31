"use client";

import { useEffect, useRef } from "react";
import { animate, inView } from "motion";

/** Lifts content in once as it scrolls into view. Anything already on screen is never hidden. */
export function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.style.opacity = "0";
    const stop = inView(
      el,
      () => {
        animate(el, { opacity: [0, 1], y: [28, 0] }, { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] });
        stop();
      },
      { amount: 0.15 },
    );
    return () => {
      stop();
      el.style.opacity = "";
    };
  }, [delay]);

  return <div ref={ref}>{children}</div>;
}
