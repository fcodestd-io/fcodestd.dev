import SectionHead from "./SectionHead";
import Reveal from "./motion/Reveal";
import Tilt from "./motion/Tilt";
import { plans, waLink } from "@/lib/content";

export default function Pricing() {
  return (
    <section id="harga" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHead
        no="03"
        label="Harga"
        title={
          <>
            Paket jelas,{" "}
            <span className="font-serif font-normal italic">tanpa kejutan</span>
          </>
        }
        desc="Pilih paket yang paling dekat dengan kebutuhanmu. Butuh sesuatu di luar itu? Kita rancang bersama."
      />

      <div className="grid items-start gap-7 lg:grid-cols-3">
        {plans.map((plan, i) => (
          <Reveal
            key={plan.name}
            delay={i * 0.1}
            scale={plan.featured ? 0.92 : 1}
            spring={plan.featured}
            className={plan.featured ? "lg:-mt-4" : ""}
          >
          <Tilt max={4}>
          <article
            className={`hard relative flex flex-col rounded-2xl p-8 ${
              plan.featured ? "bg-flame lg:pb-12" : "bg-paper"
            }`}
          >
            {plan.featured ? (
              <span className="wiggle absolute -top-4 right-6 rotate-3 rounded-md border-2 border-ink bg-butter px-3 py-1 font-mono text-xs font-bold shadow-[3px_3px_0_#15130f]">
                PALING DIPILIH
              </span>
            ) : null}

            <h3 className="label">{plan.name}</h3>
            <p className="mt-4 flex items-baseline gap-2">
              {plan.pricePrefix ? (
                <span className="font-mono text-sm font-bold">
                  {plan.pricePrefix}
                </span>
              ) : null}
              <span className="text-5xl font-extrabold leading-none tracking-tight sm:text-6xl">
                {plan.price}
              </span>
            </p>
            <p className="mt-3 text-sm font-medium opacity-75">{plan.note}</p>

            <ul className="mt-7 space-y-3 border-t-2 border-ink pt-7">
              {plan.features.map((f) => (
                <li key={f} className="flex gap-3 leading-snug">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-paper text-[11px] font-bold"
                  >
                    ✓
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <a
              href={waLink(`Halo Fcode.Dev, saya tertarik dengan paket ${plan.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn mt-9 w-full ${plan.featured ? "btn-paper" : "btn-flame"}`}
            >
              Pilih paket {plan.name}
            </a>
          </article>
          </Tilt>
          </Reveal>
        ))}
      </div>

      <p className="mt-10 text-center text-sm text-ink/60">
        Harga di atas adalah estimasi awal. Biaya final menyesuaikan lingkup
        pekerjaan. Konsultasi awal gratis.
      </p>
    </section>
  );
}
