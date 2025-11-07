import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agentic-91e446cb.vercel.app"),
  title: "Bhogapuram – Gateway to Smart Investment",
  description:
    "Secure premium gated community plots near Bhogapuram International Airport. VMRDA approved layout with highway frontage, utilities, and world-class connectivity.",
  keywords: [
    "Bhogapuram plots",
    "VMRDA approved layout",
    "real estate investment Vizag",
    "gated community Bhogapuram",
    "Miracle Software Park plots",
  ],
  openGraph: {
    title: "Bhogapuram – Gateway to Smart Investment",
    description:
      "Exclusive VMRDA approved gated community plots from 200-600 Sq. Yards at ₹18,500 per Sq. Yard. Next door to the upcoming Bhogapuram International Airport.",
    url: "https://agentic-91e446cb.vercel.app",
    siteName: "Bhogapuram Gateway",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhogapuram – Gateway to Smart Investment",
    description:
      "Invest in premium gated community plots on the Bhogapuram growth corridor with highway access and smart infrastructure.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${plusJakarta.variable} antialiased bg-slate-950`}>
        {children}
      </body>
    </html>
  );
}
