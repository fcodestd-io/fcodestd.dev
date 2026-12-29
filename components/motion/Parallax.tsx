"use client";

import {
  m,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef, type ReactNode } from "react";

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  /** px: elemen bergeser dari -distance sampai +distance selama melewati layar */
  distance?: number;
};

/** Bergeser lebih lambat/cepat dari scroll. Nilainya scroll-linked, tanpa re-render. */
export default function Parallax({
  children,
  className,
  distance = 28,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const d = reduce ? 0 : distance;
  const y = useTransform(scrollYProgress, [0, 1], [d, -d]);

  return (
    <m.div ref={ref} className={className} style={{ y }}>
      {children}
    </m.div>
  );
}
