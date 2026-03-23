import type { Metadata } from "next";
import { Sora, Outfit, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar/Navbar";
import ScrollToTop from "@/components/ScrollToTop/ScrollToTop";
import WhatsAppButton from "@/components/WhatsAppButton/WhatsAppButton";
import MobileCtaBar from "@/components/MobileCtaBar/MobileCtaBar";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://deheadoffice.com"),
  title: "DE HEAD OFFICE | Premium Grooming & Beauty for Everyone",
  description:
    "Where style meets precision. Premium unisex salon offering haircuts, styling, grooming, beauty treatments, and personal care. Book your appointment or walk in.",
  openGraph: {
    title: "DE HEAD OFFICE | Premium Grooming & Beauty for Everyone",
    description:
      "Where style meets precision. Premium unisex salon offering haircuts, styling, grooming, beauty treatments, and personal care.",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "DE HEAD OFFICE - Premium Salon",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DE HEAD OFFICE | Premium Grooming & Beauty for Everyone",
    description: "Where style meets precision. Premium grooming for everyone.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${outfit.variable} ${inter.variable}`}
    >
      <body>
        <a href="#hero" className="skipLink">
          Skip to main content
        </a>
        <Navbar />
        <main>{children}</main>
        <ScrollToTop />
        <WhatsAppButton />
        <MobileCtaBar />
      </body>
    </html>
  );
}
