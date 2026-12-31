"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";

/** A label that trails the mouse over its parent. Mouse only; touch and keyboard are unaffected. */
export function CursorPill({ label }: { label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 420, damping: 34, mass: 0.6 };
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  useEffect(() => {
    const area = ref.current?.parentElement;
    if (!area) return;
    let shown = false;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const box = area.getBoundingClientRect();
      const px = e.clientX - box.left;
      const py = e.clientY - box.top;
      x.set(px);
      y.set(py);
      // Start under the pointer rather than flying in from the corner.
      if (!shown) {
        sx.jump(px);
        sy.jump(py);
        shown = true;
        setVisible(true);
      }
    };
    const leave = () => {
      shown = false;
      setVisible(false);
    };
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", leave);
    return () => {
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", leave);
    };
  }, [x, y, sx, sy]);

  return (
    <motion.span
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute left-0 top-0 z-10"
      style={{ x: reduce ? x : sx, y: reduce ? y : sy }}
    >
      <motion.span
        className="flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-white"
        initial={false}
        animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.6 }}
        transition={{ duration: reduce ? 0 : 0.18 }}
      >
        {label}
        <ArrowUpRight size={15} />
      </motion.span>
    </motion.span>
  );
}
