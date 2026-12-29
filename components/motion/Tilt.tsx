"use client";

import { m, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef, type PointerEvent, type ReactNode } from "react";

type TiltProps = {
  children: ReactNode;
  className?: string;
  /** derajat kemiringan maksimum */
  max?: number;
};

/**
 * Kartu miring 3D mengikuti kursor. Hanya aktif untuk mouse (bukan sentuhan),
 * dan memakai motion value, jadi tidak ada re-render React saat kursor bergerak.
 */
export default function Tilt({ children, className, max = 6 }: TiltProps) {
  const rect = useRef<DOMRect | null>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 220, damping: 22 });
  const sy = useSpring(py, { stiffness: 220, damping: 22 });
  const rotateY = useTransform(sx, [0, 1], [-max, max]);
  const rotateX = useTransform(sy, [0, 1], [max, -max]);

  function onEnter(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    // ukur sekali saat masuk, bukan di setiap gerakan kursor
    rect.current = e.currentTarget.getBoundingClientRect();
  }

  function onMove(e: PointerEvent<HTMLDivElement>) {
    const r = rect.current;
    if (!r || e.pointerType !== "mouse") return;
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }

  function onLeave() {
    rect.current = null;
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <m.div
      className={className}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerEnter={onEnter}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {children}
    </m.div>
  );
}
