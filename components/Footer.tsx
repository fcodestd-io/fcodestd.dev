import Logo from "./Logo";
import Magnetic from "./motion/Magnetic";
import Reveal from "./motion/Reveal";
import { nav, services, site, waLink } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 pt-24">
        <div className="max-w-3xl">
          <Reveal as="p" x={-18} y={0} className="label text-butter">
            {"// 06 — Kontak"}
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-4 text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-7xl">
              Punya ide?{" "}
              <span className="font-serif font-normal italic text-flame">
                Ayo bangun.
              </span>
            </h2>
          </Reveal>
          <Reveal as="p" delay={0.16} y={16} className="mt-6 max-w-xl text-lg text-paper/70">
            Ceritakan kebutuhanmu. Kami balas dengan gambaran solusi, estimasi
            waktu, dan biaya, tanpa komitmen.
          </Reveal>
          <Reveal delay={0.24} className="mt-9 flex flex-wrap gap-4">
            <Magnetic>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-flame shadow-[4px_4px_0_var(--paper)]"
              >
                Chat via WhatsApp
                <span aria-hidden="true">→</span>
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={`mailto:${site.email}`}
                className="btn btn-paper shadow-[4px_4px_0_var(--flame)]"
              >
                {site.email}
              </a>
            </Magnetic>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-10 border-t border-paper/20 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo dark />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/60">
              Jasa pembuatan website dan web app custom, rapi, cepat, dan siap
              dipakai.
            </p>
          </div>

          <nav aria-label="Navigasi footer">
            <h3 className="label text-paper/50">Navigasi</h3>
            <ul className="mt-4 space-y-2.5">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="font-semibold transition-colors hover:text-flame">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="label text-paper/50">Layanan</h3>
            <ul className="mt-4 space-y-2.5 text-paper/80">
              {services.map((s) => (
                <li key={s.no}>{s.title}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="label text-paper/50">Terhubung</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="font-semibold transition-colors hover:text-flame">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="font-semibold transition-colors hover:text-flame">
                  Email
                </a>
              </li>
              <li>
                <a href={site.github} target="_blank" rel="noopener noreferrer" className="font-semibold transition-colors hover:text-flame">
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Reveal y={70} className="mt-16">
          <p
            aria-hidden="true"
            className="select-none text-center text-[22vw] font-extrabold leading-[0.8] tracking-tighter text-paper/[0.06] lg:text-[15rem]"
          >
            Fcode.Dev
          </p>
        </Reveal>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-paper/20 py-6 font-mono text-xs text-paper/50 sm:flex-row">
          <span>© 2026 Fcode.Dev. Seluruh hak dilindungi.</span>
          <span>Dibuat dengan Next.js · {site.location}</span>
        </div>
      </div>
    </footer>
  );
}
