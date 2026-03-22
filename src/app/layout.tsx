import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VisitkortExperten - Snygga & Professionella Visitkort",
  description: "Beställ professionella visitkort hos Sveriges ledande leverantör. Vi erbjuder över 20 olika varianter - från standard till lyxiga metallic-kort. Gratis designhjälp och snabb leverans.",
  keywords: "visitkort, trycksaker, visitkortsexperten, visitkortsexperten ab, guldfolierade visitkort, lackerade visitkort, metall visitkort",
  openGraph: {
    title: "VisitkortExperten - Snygga & Professionella Visitkort",
    description: "Beställ professionella visitkort hos Sveriges ledande leverantör.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sv">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
