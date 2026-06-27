import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LangProvider } from "./providers";
import { RouterTransition } from "./transition-wrapper";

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
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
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
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${inter.variable} ${jetbrainsMono.variable} font-sans`}>
        <LangProvider>
          <RouterTransition>
            {children}
          </RouterTransition>
        </LangProvider>
      </body>
    </html>
  );
}
