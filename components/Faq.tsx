import FaqItem from "./FaqItem";
import SectionHead from "./SectionHead";
import Reveal from "./motion/Reveal";
import { faqs } from "@/lib/content";

export default function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-6xl px-5 py-24">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHead
            no="05"
            label="FAQ"
            title={
              <>
                Pertanyaan yang{" "}
                <span className="font-serif font-normal italic">sering</span>{" "}
                muncul
              </>
            }
            desc="Belum ketemu jawabannya? Tanyakan langsung lewat WhatsApp, kami balas secepatnya."
          />
        </div>

        <div className="space-y-4">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={Math.min(i, 4) * 0.07} y={20}>
              <FaqItem q={f.q} a={f.a} defaultOpen={i === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
