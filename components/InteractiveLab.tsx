import SectionHead from "./SectionHead";
import Reveal from "./motion/Reveal";
import InteractiveLabClient from "./three/InteractiveLabClient";

const highlights = [
  {
    tag: "01 · Raycasting 3D",
    title: "Reaktif Kursor & Klik",
    desc: "Arahkan kursor untuk membelokkan partikel atau membangkitkan gelombang kubus secara real time.",
  },
  {
    tag: "02 · InstancedMesh",
    title: "320+ Objek di 60 FPS",
    desc: "Dirender langsung lewat GPU WebGL dengan auto-pause saat keluar viewport agar tetap ringan.",
  },
  {
    tag: "03 · Morphing Physics",
    title: "3 Mode Eksplorasi",
    desc: "Ganti antara Kinetic Core, Wave Matrix, dan Particle Morph dengan fisika pegas interaktif.",
  },
];

export default function InteractiveLab() {
  return (
    <section
      id="lab-3d"
      className="border-b-2 border-ink bg-paper-deep/65 py-24"
    >
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead
          no="00"
          label="Lab 3D Interaktif"
          title={
            <>
              Eksperimen visual{" "}
              <span className="font-serif font-normal italic">real-time</span>{" "}
              dengan Three.js
            </>
          }
          desc="Sentuh, geser, dan klik kanvas 3D di bawah ini. Kami bisa membangun pengalaman WebGL interaktif seperti ini untuk website brand atau produk digital kamu."
        />

        <Reveal y={24}>
          <InteractiveLabClient />
        </Reveal>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {highlights.map((item, i) => (
            <Reveal
              key={item.tag}
              delay={i * 0.08}
              className="hard-sm rounded-xl bg-paper p-5"
            >
              <p className="font-mono text-xs font-bold text-flame">
                {item.tag}
              </p>
              <h3 className="mt-1.5 text-lg font-extrabold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/70">
                {item.desc}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
