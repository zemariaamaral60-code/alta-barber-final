import type { Metadata } from "next";
import { Bebas_Neue, Jost } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ALTA BARBERSTUDIO — Lumiar, Lisboa",
  description:
    "Barbearia premium no Lumiar, Lisboa. Cortes, barba e estilo com os melhores profissionais. Agende a sua marcação online.",
  keywords: "barbearia, barberstudio, lumiar, lisboa, corte, barba, alta",
  openGraph: {
    title: "ALTA BARBERSTUDIO",
    description: "Elevamos o teu estilo. Barbearia premium em Lisboa.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt" className={`${bebasNeue.variable} ${jost.variable}`}>
      <body className="bg-black text-white antialiased">{children}</body>
    </html>
  );
}
