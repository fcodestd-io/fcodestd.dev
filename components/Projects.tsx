import Image from "next/image";
import SectionHead from "./SectionHead";
import Reveal from "./motion/Reveal";
import Tilt from "./motion/Tilt";
import { projects } from "@/lib/content";

export default function Projects() {
  return (
    <section id="project" className="border-y-2 border-ink bg-paper-deep">
      <div className="mx-auto max-w-6xl px-5 py-24">
        <SectionHead
          no="02"
          label="Project"
          title={
            <>
              Karya yang sudah{" "}
              <span className="font-serif font-normal italic">kami bangun</span>
            </>
          }
          desc="Beberapa project nyata: dari sistem restoran dan apotek sampai website booking, perpustakaan, dan inventory."
        />

        <div className="grid gap-6 md:grid-cols-6">
          {projects.map((p, i) => (
            <Reveal
              key={p.title}
              delay={(i % 3) * 0.08}
              className={i < 2 ? "md:col-span-3" : "md:col-span-2"}
            >
            <Tilt className="h-full">
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Buka ${p.title} (tab baru)`}
              className="hard group flex min-h-[calc(100svh-4rem-2px)] flex-col overflow-hidden rounded-2xl bg-paper transition-transform hover:-translate-y-1 md:h-full md:min-h-0"
            >
              <div className="relative min-h-[14rem] w-full flex-1 overflow-hidden border-b-2 border-ink bg-ink/10 md:flex-none md:aspect-video">
                <Image
                  src={p.image}
                  alt={`Tampilan ${p.title}`}
                  fill
                  sizes={
                    i < 2
                      ? "(min-width: 768px) 576px, 100vw"
                      : "(min-width: 768px) 384px, 100vw"
                  }
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  priority={i < 2}
                />
              </div>

              <div className="flex flex-none flex-col p-6 md:flex-1">
                <p className="label text-flame">{p.type}</p>
                <h3 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight">
                  {p.title}
                </h3>
                <p className="mt-3 flex-1 leading-relaxed text-ink/70">
                  {p.desc}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold">
                  Lihat project
                  <span
                    aria-hidden
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  >
                    ↗
                  </span>
                </span>
              </div>
            </a>
            </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
