import type { ReactNode } from "react";
import Reveal from "./motion/Reveal";

type Props = {
  no: string;
  label: string;
  title: ReactNode;
  desc?: string;
  dark?: boolean;
};

export default function SectionHead({ no, label, title, desc, dark }: Props) {
  return (
    <div className="mb-12 max-w-2xl">
      <Reveal as="p" x={-18} y={0} className={`label mb-4 ${dark ? "text-butter" : "text-flame"}`}>
        {"// "}
        {no} — {label}
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">
          {title}
        </h2>
      </Reveal>
      {desc ? (
        <Reveal
          as="p"
          delay={0.16}
          y={16}
          className={`mt-5 text-lg leading-relaxed ${
            dark ? "text-paper/70" : "text-ink/70"
          }`}
        >
          {desc}
        </Reveal>
      ) : null}
    </div>
  );
}
