"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

// Fitur animasi (~15kb) diunduh setelah halaman interaktif, bukan di bundle awal.
const loadFeatures = () => import("./features").then((mod) => mod.default);

export default function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {/* reducedMotion="user": hormati pengaturan "kurangi gerakan" di perangkat */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
