import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Inter, Poppins } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import Loader from "@/components/Loader";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Resin Muse | Premium Handcrafted Epoxy Resin Art & Decor",
  description: "Discover Resin Muse, a luxury artisan brand crafting premium handmade epoxy resin art, jewelry, coaster sets, custom furniture and artistic home decor.",
  keywords: ["epoxy resin", "luxury home decor", "handmade jewelry", "resin art", "custom tables", "artisan boutique"],
  openGraph: {
    title: "Resin Muse | Premium Handcrafted Epoxy Resin Art & Decor",
    description: "Discover Resin Muse, a luxury artisan brand crafting premium handmade epoxy resin art, jewelry, coaster sets, custom furniture and artistic home decor.",
    url: "https://resinmuse.com",
    siteName: "Resin Muse",
    locale: "en_US",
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
      lang="en"
      className={`${playfair.variable} ${cormorant.variable} ${inter.variable} ${poppins.variable} h-full antialiased`}
    >
      <head>
        {/* Preload first hero image for fast LCP */}
        <link rel="preload" as="image" href="/as1/Gemini_Generated_Image_o7lwzio7lwzio7lw.webp" />
      </head>
      <body className="min-h-full flex flex-col bg-[#FDF3F5] text-[#2D2A2A] selection:bg-[#F2D6E3] selection:text-[#2D2A2A]">
        <AppProvider>
          <Loader />
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
