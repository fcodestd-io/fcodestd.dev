import SectionHead from "./SectionHead";
import Reveal from "./motion/Reveal";
import { testimonials } from "@/lib/content";

export default function Testimonials() {
  return (
    <section id="testimoni" className="border-y-2 border-ink bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 py-24">
        <SectionHead
          dark
          no="04"
          label="Testimoni"
          title={
            <>
              Kata mereka yang sudah{" "}
              <span className="font-serif font-normal italic text-butter">
                bekerja sama
              </span>
            </>
          }
        />

        <div className="grid gap-7 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal
              as="figure"
              key={t.name}
              y={36}
              scale={0.96}
              delay={i * 0.12}
              className={`flex flex-col rounded-2xl border-2 border-paper bg-ink p-7 shadow-[6px_6px_0_var(--flame)] ${
                i === 1 ? "md:translate-y-6" : ""
              }`}
            >
              <span
                aria-hidden="true"
                className="font-serif text-7xl leading-none text-flame"
              >
                “
              </span>
              <blockquote className="-mt-3 flex-1 text-lg leading-relaxed">
                {t.quote}
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-3 border-t border-paper/20 pt-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-paper bg-butter font-extrabold text-ink">
                  {t.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-bold">{t.name}</span>
                  <span className="block font-mono text-xs text-paper/60">
                    {t.role}
                  </span>
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
