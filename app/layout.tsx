import type { Metadata } from "next";
import { Manrope, Newsreader } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Línea en calma | Registro No Llame Uruguay",
  description:
    "Prepará el mensaje correcto para solicitar el alta en el Registro Nacional No Llame de Uruguay, sin enviar tu cédula a esta web.",
  applicationName: "Línea en calma",
  keywords: ["No Llame", "Uruguay", "URSEC", "llamadas no deseadas", "6622"],
  openGraph: {
    title: "Menos llamadas. Más tranquilidad.",
    description: "Guía independiente para solicitar el alta en el Registro No Llame de Uruguay.",
    locale: "es_UY",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-UY">
      <body className={`${manrope.variable} ${newsreader.variable}`}>
        {children}
      </body>
    </html>
  );
}
