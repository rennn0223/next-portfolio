"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/app/providers";
import Nav from "@/components/Nav";
import Cursor from "@/components/Cursor";
import { CONTACT_LINKS } from "@/lib/data";

export default function ContactPage() {
  const { lang, setLang } = useLang();
  const isEn = lang === "en";
  const titleRef = useRef(null);
  const inView = useInView(titleRef, { once: true });

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <Cursor />
      <Nav lang={lang} setLang={setLang} />

      <section
        style={{
          paddingTop: 120,
          paddingBottom: 100,
          paddingLeft: "max(32px, 4vw)",
          paddingRight: "max(32px, 4vw)",
        }}
      >
        {/* Header */}
        <div style={{ maxWidth: 680, marginBottom: 64 }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 9,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "var(--muted)",
              marginBottom: 16,
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontWeight: 500,
            }}
          >
            <span style={{ width: 20, height: 1, background: "var(--accent)" }} />
            {isEn ? "Get In Touch" : "建立聯繫"}
          </motion.div>

          <motion.h1
            ref={titleRef}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(48px, 7vw, 88px)",
              fontWeight: 700,
              lineHeight: 0.9,
              letterSpacing: "-0.025em",
              color: "var(--fg)",
            }}
          >
            {isEn ? "Contact" : "聯絡"}
          </motion.h1>
        </div>

        <div style={{ maxWidth: 640 }}>
          {/* Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
            style={{
              background: "var(--bg2)",
              border: "1px solid var(--border)",
              padding: 40,
            }}
          >
            {/* Terminal prompt */}
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                color: "var(--accent)",
                marginBottom: 28,
                letterSpacing: "0.1em",
              }}
            >
              ❯ {isEn ? "initiating_communication_protocol..." : "建立通訊協定..."}
            </div>

            {/* Links */}
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {CONTACT_LINKS.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  whileHover={{ x: 8 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.07 }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    padding: "18px 0",
                    borderBottom: "1px solid var(--border)",
                    textDecoration: "none",
                  }}
                  className="group last:border-0"
                >
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 9,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "var(--muted)",
                      width: 96,
                      flexShrink: 0,
                      fontWeight: 500,
                    }}
                  >
                    [{link.label}]
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 12,
                      color: "var(--fg)",
                      flex: 1,
                      minWidth: 0,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      transition: "color 0.2s",
                    }}
                    className="group-hover:text-primary"
                  >
                    {link.value}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 12,
                      color: "var(--muted)",
                      flexShrink: 0,
                      transition: "color 0.2s",
                    }}
                    className="group-hover:text-primary"
                  >
                    →
                  </span>
                </motion.a>
              ))}
            </div>

            {/* Footer note */}
            <div
              style={{
                marginTop: 28,
                paddingTop: 20,
                borderTop: "1px solid var(--border)",
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                color: "var(--muted)",
                lineHeight: 1.7,
                letterSpacing: "0.04em",
              }}
            >
              {isEn
                ? "Available for Digital Twin & Agentic AI infrastructure collaborations."
                : "歡迎關於數位孿生與 Agentic AI 基礎設施的開發合作洽詢。"}
            </div>
          </motion.div>
        </div>
      </section>

      <footer
        style={{
          padding: "28px max(32px, 4vw)",
          textAlign: "center",
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          color: "var(--muted)",
          borderTop: "1px solid var(--border)",
          letterSpacing: "0.05em",
        }}
      >
        <span style={{ color: "var(--accent)" }}>©</span> 2026 LIN, SHU-JEN
      </footer>
    </div>
  );
}
