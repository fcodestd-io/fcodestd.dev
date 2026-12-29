"use client";

import { m } from "motion/react";
import { useId, useState } from "react";

type FaqItemProps = {
  q: string;
  a: string;
  defaultOpen?: boolean;
};

/**
 * Accordion dengan animasi tinggi. Jawaban tetap ada di HTML (hanya disembunyikan
 * lewat height 0), jadi tetap terbaca mesin pencari seperti <details> sebelumnya.
 */
export default function FaqItem({ q, a, defaultOpen = false }: FaqItemProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <div
      className={`hard-sm rounded-xl transition-colors duration-300 ${
        open ? "bg-butter" : "bg-paper"
      }`}
    >
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left text-lg font-bold leading-snug"
        >
          {q}
          <m.span
            aria-hidden="true"
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-paper font-mono text-lg leading-none"
          >
            +
          </m.span>
        </button>
      </h3>
      <m.div
        id={panelId}
        role="region"
        aria-hidden={!open}
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
        className="overflow-hidden"
      >
        <p className="px-6 pb-6 leading-relaxed text-ink/80">{a}</p>
      </m.div>
    </div>
  );
}
