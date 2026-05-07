import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import { GTMHead, GTMBody } from "@/components/GTM";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://workshopalexania.luizcurti.com.br"),
  title: {
    default: "Workshop: Empresário Rico x Empresário Pobre — Alexânia 08/05",
    template: "%s | Workshop Alexânia",
  },
  description:
    "Workshop gratuito e presencial. Sexta 08/05 às 19h, no Sindicato Rural de Alexânia. Com Luiz Curti e Sergião Leão. Empresário Rico x Empresário Pobre — o comportamento que separa quem cresce de quem só trabalha muito.",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Workshop Alexânia 08/05",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${bebasNeue.variable} ${inter.variable}`}>
      <body><GTMHead /><GTMBody />{children}</body>
    </html>
  );
}
