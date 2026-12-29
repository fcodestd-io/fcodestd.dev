import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import MotionProvider from "@/components/motion/MotionProvider";
import ScrollUI from "@/components/motion/ScrollUI";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fcode.Dev — Jasa Pembuatan Website & Web App",
  description:
    "Fcode.Dev membuat website company profile, landing page, sistem kasir, dan web app custom yang rapi, cepat, dan siap dipakai bisnis kamu.",
  openGraph: {
    title: "Fcode.Dev — Jasa Pembuatan Website & Web App",
    description:
      "Website dan web app custom yang dibangun rapi, dari desain sampai deploy.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${bricolage.variable} ${instrument.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <MotionProvider>
          <ScrollUI />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
