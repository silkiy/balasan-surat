import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Lora, Caveat } from "next/font/google";
import "./globals.css";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const loraSerif = Lora({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const caveatHand = Caveat({
  variable: "--font-hand",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Untuk Rumahku 🤍 — Balasan Surat Cinta",
  description:
    "Sebuah balasan tulus untuk surat terindah dari seseorang yang selalu menjadi tempat ternyaman untuk pulang.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${jakartaSans.variable} ${loraSerif.variable} ${caveatHand.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#FAF7F2] text-[#2D2422] antialiased selection:bg-[#F3D7D7] selection:text-[#7A2E2E] overflow-x-hidden font-sans">
        {children}
      </body>
    </html>
  );
}
