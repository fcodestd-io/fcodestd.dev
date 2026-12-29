"use client";

import {
  AnimatePresence,
  m,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react";
import { useState } from "react";

/** Progress bar scroll di paling atas + tombol "kembali ke atas". */
export default function ScrollUI() {
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });
  const [showTop, setShowTop] = useState(false);

  // setState hanya berubah saat melewati ambang, bukan di setiap frame scroll
  useMotionValueEvent(scrollY, "change", (v) => {
    setShowTop(v > 700);
  });

  return (
    <>
      <m.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-flame"
        style={{ scaleX }}
      />
      <AnimatePresence>
        {showTop ? (
          <m.a
            key="top"
            href="#top"
            aria-label="Kembali ke atas"
            className="hard-sm fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-flame text-xl font-bold"
            initial={{ opacity: 0, y: 24, scale: 0.7 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.7 }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 380, damping: 24 }}
          >
            <span aria-hidden="true">↑</span>
          </m.a>
        ) : null}
      </AnimatePresence>
    </>
  );
}
