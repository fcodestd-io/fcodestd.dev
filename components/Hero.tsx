import type { CSSProperties } from "react";
import { stack, waLink } from "@/lib/content";
import Magnetic from "./motion/Magnetic";
import Parallax from "./motion/Parallax";
import Tilt from "./motion/Tilt";

// delay animasi masuk (CSS) per urutan elemen
const d = (n: number) => ({ "--d": n }) as CSSProperties;

const codeLines = [
  <>
    <span className="text-flame">const</span> proyek <span className="text-paper/60">=</span> {"{"}
  </>,
  <>
    {"  "}tipe: <span className="text-butter">&quot;web app&quot;</span>,
  </>,
  <>
    {"  "}stack: [<span className="text-butter">&quot;Next.js&quot;</span>,{" "}
    <span className="text-butter">&quot;TypeScript&quot;</span>],
  </>,
  <>
    {"  "}desain: <span className="text-butter">&quot;custom&quot;</span>,
  </>,
  <>
    {"  "}responsif: <span className="text-mint">true</span>,
  </>,
  <>
    {"  "}status: <span className="text-butter">&quot;live&quot;</span>,
  </>,
  <>{"}"}</>,
];

export default function Hero() {
  const marquee = [...stack, ...stack];

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:pb-28 lg:pt-20">
        <div>
          <p
            className="rise hard-sm mb-7 inline-flex items-center gap-2.5 rounded-full bg-paper px-4 py-2 font-mono text-xs font-bold"
            style={d(0)}
          >
            <span className="live-dot inline-block h-2.5 w-2.5 rounded-full bg-mint" />
            MENERIMA PROYEK BARU
          </p>

          <h1
            className="rise text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl"
            style={d(1)}
          >
            Website &amp; web app yang{" "}
            <span className="relative inline-block">
              <span className="relative z-10 font-serif text-[1.08em] font-normal italic">
                dibangun rapi
              </span>
              <span
                aria-hidden="true"
                className="hl-draw absolute inset-x-[-0.1em] bottom-[0.08em] z-0 h-[0.38em] -rotate-1 bg-butter"
              />
            </span>
            , jalan kencang.
          </h1>

          <p
            className="rise mt-7 max-w-xl text-lg leading-relaxed text-ink/75 sm:text-xl"
            style={d(2)}
          >
            <strong className="font-bold text-ink">Fcode.Dev</strong> membuat
            company profile, landing page, sistem kasir, sampai dashboard
            custom, dari desain, coding, sampai online.
          </p>

          <div className="rise mt-9 flex flex-wrap gap-4" style={d(3)}>
            <Magnetic>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-flame"
              >
                Mulai proyek
                <span aria-hidden="true">→</span>
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#project" className="btn btn-paper">
                Lihat project
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Visual: jendela kode */}
        <Parallax className="mx-auto w-full max-w-md lg:max-w-none">
          <div className="rise relative" style={d(2)}>
          <Tilt>
          <div className="hard overflow-hidden rounded-2xl bg-ink text-paper">
            <div className="flex items-center gap-2 border-b-2 border-paper/20 bg-paper/5 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-flame" />
              <span className="h-3 w-3 rounded-full bg-butter" />
              <span className="h-3 w-3 rounded-full bg-mint" />
              <span className="ml-3 truncate rounded-md bg-paper/10 px-3 py-1 font-mono text-[11px] text-paper/70">
                fcode.dev/proyek-kamu
              </span>
            </div>
            <pre className="overflow-x-auto px-5 py-6 font-mono text-[13px] leading-7 sm:text-sm">
              {codeLines.map((line, i) => (
                <div
                  key={i}
                  className="code-line"
                  style={{ "--i": i } as CSSProperties}
                >
                  {line}
                </div>
              ))}
              <div
                className="code-line mt-1 text-paper/50"
                style={{ "--i": codeLines.length } as CSSProperties}
              >
                {"> "}deploy berhasil
                <span className="cursor-blink ml-1 inline-block h-4 w-2 translate-y-0.5 bg-flame" />
              </div>
            </pre>
          </div>
          </Tilt>

          <span
            className="sticker -left-3 -top-5 bg-butter sm:-left-6"
            style={{ "--r": "-6deg", transform: "rotate(-6deg)" } as CSSProperties}
          >
            RESPONSIF
          </span>
          <span
            className="sticker -right-2 top-1/3 bg-flame sm:-right-6"
            style={{ "--r": "5deg", transform: "rotate(5deg)", animationDelay: "-1.5s" } as CSSProperties}
          >
            CEPAT
          </span>
          <span
            className="sticker -bottom-5 left-8 bg-mint"
            style={{ "--r": "-3deg", transform: "rotate(-3deg)", animationDelay: "-3s" } as CSSProperties}
          >
            RAPI
          </span>
          </div>
        </Parallax>
      </div>

      {/* Ticker stack */}
      <div className="marquee overflow-hidden border-y-2 border-ink bg-ink py-4 text-paper" aria-label="Teknologi yang kami gunakan">
        <div className="marquee-track" aria-hidden="true">
          {marquee.map((item, i) => (
            <span key={i} className="flex items-center font-mono text-sm font-bold uppercase tracking-wider">
              <span className="px-7">{item}</span>
              <span className="text-flame">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
