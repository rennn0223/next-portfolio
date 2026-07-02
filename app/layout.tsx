import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import { cookies } from "next/headers";
import "./globals.css";
import { LangProvider, type Lang } from "./providers";
import { RouterTransition } from "./transition-wrapper";
import Nav from "@/components/Nav";
import Cursor from "@/components/Cursor";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["300", "400", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shujenlin.com"),
  title: {
    default: "LIN, SHU-JEN | Systems Architect",
    template: "%s | LIN, SHU-JEN",
  },
  description:
    "Digital Twins & Embodied AI Infrastructure. NVIDIA GTC 2026 Exhibitor. Partnering with MSI Innovation Center.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shujenlin.com",
    title: "LIN, SHU-JEN | Systems Architect",
    description:
      "Digital Twins & Embodied AI Infrastructure. NVIDIA GTC 2026 Exhibitor. Partnering with MSI Innovation Center.",
    siteName: "LIN, SHU-JEN Portfolio",
  },
  twitter: {
    card: "summary",
    title: "LIN, SHU-JEN | Systems Architect",
    description:
      "Digital Twins & Embodied AI Infrastructure. NVIDIA GTC 2026 Exhibitor. Partnering with MSI Innovation Center.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Keep in sync with LANG_KEY in providers.tsx (can't import it — that module is "use client")
  const cookieLang = cookies().get("portfolio-lang")?.value;
  const initialLang: Lang = cookieLang === "zh" ? "zh" : "en";

  return (
    <html lang={initialLang === "zh" ? "zh-Hant" : "en"}>
      <body className={`${cormorant.variable} ${inter.variable} ${jetbrainsMono.variable} font-sans`}>
        <LangProvider initialLang={initialLang}>
          <Cursor />
          <Nav />
          <RouterTransition>
            {children}
          </RouterTransition>
        </LangProvider>
      </body>
    </html>
  );
}
