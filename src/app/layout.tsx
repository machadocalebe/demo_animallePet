import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Animalle Pet Boutique — Spa & Centro Estético Premium",
  description:
    "Muito mais que um banho. Um dia de spa e bem-estar para o seu melhor amigo. Banho, tosa, hidratação e higiene premium com produtos naturais e profissionais certificadas.",
  keywords: "banho e tosa, pet boutique, spa para pets, grooming, hidratação pet, tosa estética, Rio de Janeiro",
  openGraph: {
    title: "Animalle Pet Boutique",
    description: "O spa mais exclusivo para o seu pet. Agende agora!",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${playfair.variable} ${montserrat.variable} antialiased overflow-x-hidden max-w-[100vw]`}
    >
      <body className="font-sans min-h-screen flex flex-col bg-animalle-light text-animalle-purple overflow-x-hidden w-full max-w-[100vw]">
        {children}
      </body>
    </html>
  );
}
