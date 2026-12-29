"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";

const tags = {
  div: m.div,
  article: m.article,
  figure: m.figure,
  li: m.li,
  p: m.p,
  span: m.span,
} as const;

type Tag = keyof typeof tags;

type RevealProps = {
  as?: Tag;
  children: ReactNode;
  className?: string;
  /** detik. Pakai delay kecil berbasis kolom ((i % 3) * 0.08), bukan index penuh. */
  delay?: number;
  x?: number;
  y?: number;
  scale?: number;
  /** transisi pegas (memantul) alih-alih easing biasa */
  spring?: boolean;
};

const EASE: [number, number, number, number] = [0.2, 0.7, 0.2, 1];

/**
 * Muncul (fade + geser) sekali saat masuk viewport.
 * Hanya animasi transform & opacity, jadi dikerjakan GPU dan tidak memicu reflow.
 */
export default function Reveal({
  as = "div",
  children,
  className,
  delay = 0,
  x = 0,
  y = 28,
  scale = 1,
  spring = false,
}: RevealProps) {
  const Comp = tags[as] as typeof m.div;

  return (
    <Comp
      className={className}
      initial={{ opacity: 0, x, y, scale }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={
        spring
          ? { type: "spring", stiffness: 260, damping: 18, delay }
          : { duration: 0.6, delay, ease: EASE }
      }
    >
      {children}
    </Comp>
  );
}
