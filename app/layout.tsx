import type { Metadata } from "next";
import { Lora } from "next/font/google";
import "./globals.css";

const lora = Lora({ subsets: ["latin"], variable: "--font-lora" });
const siteUrl = "https://psirobertamenezes.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Psicóloga em Manaus (AM) | Roberta Menezes",
  description: "Psicóloga, neuropsicóloga e psicopedagoga em Manaus, Amazonas. Psicoterapia presencial em Manaus e atendimento online em todo o Brasil. CRP 20/13108.",
  applicationName: "Roberta Menezes Psicologia",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Roberta Menezes Psicologia",
    title: "Psicóloga em Manaus (AM) | Roberta Menezes",
    description: "Psicoterapia presencial em Manaus e atendimento psicológico online em todo o Brasil. Psicóloga e neuropsicóloga, CRP 20/13108.",
    url: "/",
    images: [
      {
        url: "/images/hero-image2.webp",
        width: 1155,
        height: 1080,
        alt: "Roberta Menezes em seu consultório",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Psicóloga em Manaus (AM) | Roberta Menezes",
    description: "Psicoterapia presencial em Manaus e atendimento psicológico online em todo o Brasil. Psicóloga e neuropsicóloga, CRP 20/13108.",
    images: ["/images/hero-image2.webp"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={lora.variable}>
      <body>{children}</body>
    </html>
  );
}
