"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "@/app/providers";

const NAV_ITEMS = [
  { href: "/",             labelEn: "Home",         labelZh: "首頁" },
  { href: "/projects",     labelEn: "Projects",     labelZh: "專案" },
  { href: "/timeline",     labelEn: "Timeline",     labelZh: "時間軸" },
  { href: "/certificates", labelEn: "Certificates", labelZh: "認證" },
  { href: "/contact",      labelEn: "Contact",      labelZh: "聯絡" },
];

export default function Nav() {
  const { lang, setLang } = useLang();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const active = NAV_ITEMS.find((item) => item.href === pathname)?.href;

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <motion.nav
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: "rgba(245,241,235,0.92)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(13,11,9,0.1)",
        height: 64,
        display: "flex",
        alignItems: "center",
      }}
    >
      <div className="w-full max-w-7xl mx-auto px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <img
            src="/assets/partnership.jpeg"
            alt="NVIDIA GTC × NCHU × MSI"
            width={183}
            height={30}
            style={{
              height: 30,
              width: "auto",
              objectFit: "contain",
              mixBlendMode: "multiply",
            }}
          />
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-9">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative pb-1"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: active === item.href ? "var(--fg)" : "#5a5248",
                textDecoration: "none",
                transition: "color 0.3s",
              }}
            >
              {lang === "en" ? item.labelEn : item.labelZh}
              {active === item.href && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute -bottom-1 left-0 right-0"
                  style={{ height: 1.5, background: "var(--accent)" }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* Lang toggle */}
        <button
          onClick={() => setLang(lang === "en" ? "zh" : "en")}
          className="hidden md:block"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            fontWeight: 500,
            letterSpacing: "0.08em",
            border: "1px solid rgba(13,11,9,0.12)",
            padding: "7px 16px",
            color: "var(--muted)",
            background: "transparent",
            cursor: "pointer",
            transition: "border-color 0.2s, color 0.2s",
          }}
        >
          {lang === "en" ? "中文" : "EN"}
        </button>

        {/* Mobile toggle */}
        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{ color: "var(--muted)", fontSize: 20, background: "none", border: "none", cursor: "pointer" }}
          aria-label={lang === "en" ? "Toggle menu" : "切換選單"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="md:hidden absolute top-16 left-0 right-0"
            style={{
              background: "rgba(245,241,235,0.98)",
              backdropFilter: "blur(12px)",
              borderBottom: "1px solid rgba(13,11,9,0.1)",
            }}
          >
            <div className="px-8 py-4 flex flex-col gap-0">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    fontWeight: 500,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: active === item.href ? "var(--accent)" : "var(--muted)",
                    textDecoration: "none",
                    padding: "14px 0",
                    borderBottom: "1px solid rgba(13,11,9,0.06)",
                    display: "block",
                  }}
                >
                  {lang === "en" ? item.labelEn : item.labelZh}
                </Link>
              ))}
              <button
                onClick={() => { setLang(lang === "en" ? "zh" : "en"); setMobileOpen(false); }}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  letterSpacing: "0.1em",
                  color: "var(--accent)",
                  padding: "14px 0",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  textAlign: "left",
                }}
              >
                {lang === "en" ? "切換中文" : "Switch to EN"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
