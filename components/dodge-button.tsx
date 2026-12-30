"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

// Positions of the button's centre inside the box. Each jump clears the cursor.
const spots = [
  { left: "50%", top: "50%" },
  { left: "76%", top: "32%" },
  { left: "24%", top: "66%" },
  { left: "68%", top: "58%" },
];

/**
 * A small taste of the simulator's dodging button: it moves away from a mouse
 * three times, then gives in. Touch, keyboard and reduced-motion users can
 * open the link straight away.
 */
export function DodgeButton({ href }: { href: string }) {
  const [dodges, setDodges] = useState(0);
  const reduce = useReducedMotion();
  const done = dodges >= spots.length - 1;

  return (
    <div className="relative h-40 overflow-hidden rounded-2xl bg-night">
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        initial={false}
        animate={spots[dodges]}
        style={{ x: "-50%", y: "-50%" }}
        transition={{ type: "spring", stiffness: 500, damping: 32 }}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse" && !reduce && !done) setDodges((n) => n + 1);
        }}
        className="absolute flex h-11 w-40 items-center justify-center rounded-full bg-white text-sm font-medium text-ink"
      >
        {done ? "Fine. Open it" : "Try to open it"}
      </motion.a>
    </div>
  );
}
