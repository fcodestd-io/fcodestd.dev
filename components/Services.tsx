import SectionHead from "./SectionHead";
import Reveal from "./motion/Reveal";
import { process, services } from "@/lib/content";

export default function Services() {
  return (
    <section id="layanan" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHead
        no="01"
        label="Layanan"
        title={
          <>
            Satu tim untuk{" "}
            <span className="font-serif font-normal italic">semua</span>{" "}
            kebutuhan digital
          </>
        }
        desc="Dari halaman sederhana sampai sistem yang menjalankan operasional bisnis harian."
      />

      <div className="grid gap-5 sm:grid-cols-2">
        {services.map((s, i) => (
          <Reveal
            as="article"
            key={s.no}
            delay={(i % 2) * 0.1}
            className={`hard group rounded-2xl p-7 transition-transform hover:-translate-y-1 ${
              i % 2 === 0 ? "bg-paper" : "bg-paper-deep"
            }`}
          >
            <p className="font-mono text-sm font-bold text-flame">{s.no}</p>
            <h3 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight">
              {s.title}
            </h3>
            <p className="mt-3 leading-relaxed text-ink/70">{s.desc}</p>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-14">
      <ol className="grid gap-0 overflow-hidden rounded-2xl border-2 border-ink bg-paper sm:grid-cols-4">
        {process.map((p, i) => (
          <li
            key={p.step}
            className="flex items-center gap-4 border-b-2 border-ink px-6 py-5 last:border-b-0 sm:border-b-0 sm:border-r-2 sm:last:border-r-0"
          >
            <Reveal
              as="span"
              y={0}
              scale={0.3}
              spring
              delay={0.2 + i * 0.12}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-butter font-mono text-sm font-bold"
            >
              {i + 1}
            </Reveal>
            <span>
              <span className="block font-extrabold leading-tight">{p.step}</span>
              <span className="block text-sm text-ink/60">{p.note}</span>
            </span>
          </li>
        ))}
      </ol>
      </Reveal>
    </section>
  );
}
