import type { Metadata } from "next";
import { DM_Serif_Display, Roboto } from "next/font/google";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-dm-serif",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pathfindr | ABC AI Accelerator",
  description: "ABC AI Accelerator Proposal - Prepared by Pathfindr",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSerif.variable} ${roboto.variable}`}>
      <body className="bg-brand-midnight text-brand-cloud overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
