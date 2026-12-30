"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { profile } from "@/data/portfolio";

const links = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // Close the menu when the route changes (link, back button, anything).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-3 z-40 px-3">
      <div className="relative mx-auto max-w-[46rem]">
        <div className="flex h-14 items-center justify-between rounded-full border border-line bg-white/85 pl-6 pr-2 shadow-[0_8px_30px_-18px_rgba(16,17,21,0.25)] backdrop-blur-md">
          <Link href="/" className="rounded-sm text-[1.0625rem] font-semibold tracking-[-0.03em]" aria-label={`${profile.name}, home`}>
            {profile.shortName}
            <span className="text-accent">.</span>
          </Link>

          <nav aria-label="Main" className="hidden sm:block">
            <ul className="flex items-center">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`relative block rounded-full px-3.5 py-2 text-sm transition-colors ${isActive(link.href) ? "text-ink" : "text-muted hover:text-ink"}`}
                  >
                    {isActive(link.href) && (
                      <motion.span layoutId="nav-active" className="absolute inset-0 rounded-full bg-tile" transition={{ type: "spring", bounce: 0.15, duration: 0.45 }} />
                    )}
                    <span className="relative">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <button
            ref={toggle}
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full sm:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-menu"
              aria-label="Main"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="absolute inset-x-0 top-16 rounded-3xl border border-line bg-white p-2 shadow-[0_24px_50px_-24px_rgba(16,17,21,0.35)] sm:hidden"
            >
              <ul>
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={`block rounded-2xl px-4 py-3 text-lg tracking-[-0.02em] ${isActive(link.href) ? "bg-tile font-medium" : "text-muted"}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
