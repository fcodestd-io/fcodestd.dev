"use client";

import { AnimatePresence, m } from "motion/react";
import { useState } from "react";
import Logo from "./Logo";
import { nav, waLink } from "@/lib/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" aria-label="Fcode.Dev — ke atas" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-semibold transition-colors hover:bg-ink hover:text-paper"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-flame btn-sm hidden md:inline-flex"
        >
          Hubungi kami
        </a>

        <button
          type="button"
          className="hard-sm rounded-lg bg-paper px-3 py-2 font-mono text-xs font-bold md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "TUTUP" : "MENU"}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open ? (
          <m.div
            key="menu"
            id="menu-mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
            className="overflow-hidden border-t-2 border-ink bg-paper md:hidden"
          >
            <div className="px-5 pb-5 pt-3">
              <nav className="flex flex-col" aria-label="Navigasi mobile">
                {nav.map((item, i) => (
                  <m.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, duration: 0.3 }}
                    className="border-b border-ink/15 py-3 text-lg font-bold"
                  >
                    {item.label}
                  </m.a>
                ))}
              </nav>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-flame mt-4 w-full"
              >
                Hubungi kami
              </a>
            </div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
