"use client";

import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import type { LabMode, MorphShape } from "./ThreeCanvas";

const ThreeCanvas = dynamic(() => import("./ThreeCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-ink text-paper">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-paper/20 border-t-flame" />
      <p className="font-mono text-xs tracking-wider text-paper/60">
        MEMUAT ENGINE THREE.JS...
      </p>
    </div>
  ),
});

const MODES: { id: LabMode; label: string; badge: string }[] = [
  { id: "orbit", label: "Kinetic Core", badge: "Inti & Satelit" },
  { id: "wave", label: "Wave Matrix", badge: "324 Kubus 3D" },
  { id: "morph", label: "Particle Morph", badge: "1.400 Partikel" },
];

const SHAPES: { id: MorphShape; label: string }[] = [
  { id: "torus", label: "Torus Knot" },
  { id: "helix", label: "DNA Helix" },
  { id: "sphere", label: "Sphere Shell" },
];

const ENERGIES: { value: number; label: string }[] = [
  { value: 0.6, label: "0.6x" },
  { value: 1, label: "1.0x" },
  { value: 1.6, label: "1.6x" },
];

export default function InteractiveLabClient() {
  const [mode, setMode] = useState<LabMode>("orbit");
  const [morphShape, setMorphShape] = useState<MorphShape>("torus");
  const [wireframe, setWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [energy, setEnergy] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [pulseSeq, setPulseSeq] = useState(0);
  const [resetSeq, setResetSeq] = useState(0);
  const [fps, setFps] = useState<number>(60);

  const handleFps = useCallback((nextFps: number) => {
    setFps(nextFps);
  }, []);

  const triggerPulse = () => setPulseSeq((n) => n + 1);
  const triggerReset = () => {
    setZoom(1);
    setResetSeq((n) => n + 1);
  };

  const stepZoom = (delta: number) => {
    setZoom((z) =>
      Number(Math.min(1.45, Math.max(0.75, z + delta)).toFixed(2)),
    );
  };

  return (
    <div className="hard overflow-hidden rounded-2xl bg-ink text-paper">
      {/* Header jendela ala terminal studio */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-paper/20 bg-paper/5 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-flame" />
          <span className="h-3 w-3 rounded-full bg-butter" />
          <span className="h-3 w-3 rounded-full bg-mint" />
          <span className="ml-2 rounded-md bg-paper/10 px-2.5 py-1 font-mono text-[11px] text-paper/75">
            fcode.dev/three-lab.webgl
          </span>
        </div>

        <div className="flex items-center gap-2.5 font-mono text-[11px]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-paper/20 bg-paper/5 px-2.5 py-1 text-paper/80">
            <span className="live-dot inline-block h-2 w-2 rounded-full bg-mint" />
            {fps} FPS · WebGL
          </span>
          <span className="hidden rounded-full border border-paper/20 bg-butter px-2.5 py-1 font-bold text-ink sm:inline-block">
            {MODES.find((m) => m.id === mode)?.badge}
          </span>
        </div>
      </div>

      {/* Mode Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-paper/15 bg-ink px-4 py-3">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Pilih mode animasi Three.js"
        >
          {MODES.map((item) => {
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(item.id)}
                className={`cursor-pointer rounded-full border-2 px-3.5 py-1.5 font-mono text-xs font-bold transition-all ${
                  active
                    ? "border-paper bg-butter text-ink shadow-[2px_2px_0_var(--flame)]"
                    : "border-paper/25 bg-paper/5 text-paper/80 hover:border-paper/60 hover:text-paper"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {mode === "morph" ? (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[11px] text-paper/50">
              BENTUK:
            </span>
            {SHAPES.map((s) => {
              const active = morphShape === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setMorphShape(s.id)}
                  className={`cursor-pointer rounded-md border px-2.5 py-1 font-mono text-[11px] font-bold transition-colors ${
                    active
                      ? "border-mint bg-mint text-ink"
                      : "border-paper/20 bg-paper/5 text-paper/75 hover:border-paper/50"
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        ) : (
          <p className="hidden font-mono text-[11px] text-paper/55 md:block">
            Drag untuk putar · Hover untuk reaksi · Klik untuk gelombang
          </p>
        )}
      </div>

      {/* Viewport Canvas 3D */}
      <div className="relative h-[400px] w-full select-none sm:h-[480px] lg:h-[520px]">
        <ThreeCanvas
          mode={mode}
          morphShape={morphShape}
          wireframe={wireframe}
          autoRotate={autoRotate}
          energy={energy}
          zoom={zoom}
          pulseSeq={pulseSeq}
          resetSeq={resetSeq}
          onFpsChange={handleFps}
        />

        {/* Hint overlay untuk mobile & desktop */}
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-end justify-between gap-2">
          <span className="rounded-lg border border-paper/20 bg-ink/80 px-3 py-1.5 font-mono text-[11px] text-paper/80 backdrop-blur-sm">
            {mode === "wave"
              ? "Gerakkan kursor di atas kubus · Klik untuk riak gelombang"
              : mode === "morph"
                ? "Pilih bentuk di atas · Klik kanvas untuk ledakan partikel"
                : "Geser untuk putar 360° · Klik untuk ledakan energi"}
          </span>

          <span className="hidden rounded-lg border border-paper/20 bg-ink/80 px-2.5 py-1.5 font-mono text-[11px] text-butter backdrop-blur-sm sm:inline-block">
            Zoom {Math.round(zoom * 100)}%
          </span>
        </div>
      </div>

      {/* Dock Kontrol Interaktif */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-paper/20 bg-paper/5 px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={triggerPulse}
            className="cursor-pointer rounded-full border-2 border-ink bg-flame px-3.5 py-1.5 font-mono text-xs font-bold text-ink shadow-[2px_2px_0_var(--paper)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            ✦ Ledakkan Pulse
          </button>

          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className={`cursor-pointer rounded-full border px-3 py-1.5 font-mono text-xs font-bold transition-colors ${
              autoRotate
                ? "border-mint bg-mint/15 text-mint"
                : "border-paper/25 bg-paper/5 text-paper/75 hover:border-paper/60"
            }`}
          >
            {autoRotate ? "⏸ Auto-Putar" : "▶ Putar"}
          </button>

          {mode !== "morph" ? (
            <button
              type="button"
              onClick={() => setWireframe((v) => !v)}
              className={`cursor-pointer rounded-full border px-3 py-1.5 font-mono text-xs font-bold transition-colors ${
                wireframe
                  ? "border-butter bg-butter text-ink"
                  : "border-paper/25 bg-paper/5 text-paper/75 hover:border-paper/60"
              }`}
            >
              Wireframe
            </button>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="flex items-center overflow-hidden rounded-full border border-paper/25"
            aria-label="Kecepatan animasi"
          >
            <span className="px-2.5 font-mono text-[11px] text-paper/50">
              SPEED
            </span>
            {ENERGIES.map((e) => (
              <button
                key={e.label}
                type="button"
                onClick={() => setEnergy(e.value)}
                className={`cursor-pointer px-2.5 py-1 font-mono text-[11px] font-bold transition-colors ${
                  energy === e.value
                    ? "bg-paper text-ink"
                    : "text-paper/70 hover:bg-paper/10"
                }`}
              >
                {e.label}
              </button>
            ))}
          </div>

          <div className="flex items-center overflow-hidden rounded-full border border-paper/25">
            <button
              type="button"
              aria-label="Perkecil tampilan 3D"
              onClick={() => stepZoom(-0.15)}
              className="cursor-pointer px-2.5 py-1 font-mono text-xs font-bold text-paper/80 hover:bg-paper/10"
            >
              −
            </button>
            <span className="border-x border-paper/20 px-2 font-mono text-[11px] text-paper/65">
              ZOOM
            </span>
            <button
              type="button"
              aria-label="Perbesar tampilan 3D"
              onClick={() => stepZoom(0.15)}
              className="cursor-pointer px-2.5 py-1 font-mono text-xs font-bold text-paper/80 hover:bg-paper/10"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={triggerReset}
            className="cursor-pointer rounded-full border border-paper/25 px-3 py-1 font-mono text-xs font-bold text-paper/80 transition-colors hover:border-paper hover:text-paper"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
