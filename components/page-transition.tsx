"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";

/** Fades a page in after client-side navigation. The first load is never hidden. */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [firstPath] = useState(pathname);
  const [navigated, setNavigated] = useState(false);
  if (!navigated && pathname !== firstPath) setNavigated(true);

  return (
    <motion.div
      key={pathname}
      initial={navigated ? { opacity: 0, y: 10 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
