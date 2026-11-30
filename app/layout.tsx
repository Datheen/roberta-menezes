import type { Metadata } from "next";
import { Caveat, Lora } from "next/font/google";
import "./globals.css";

const lora = Lora({ subsets: ["latin"], variable: "--font-lora" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat" });

export const metadata: Metadata = {
  title: "Roberta Menezes | Psicóloga",
  description: "Atendimento psicológico online ou presencial com acolhimento, escuta e cuidado.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${lora.variable} ${caveat.variable}`}>
      <body>{children}</body>
    </html>
  );
}
