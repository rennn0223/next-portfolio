"use client";
import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/app/providers";
import Nav from "@/components/Nav";
import Cursor from "@/components/Cursor";
import Hero from "@/components/Hero";
import { PROJECTS } from "@/lib/data";

// Show first 3 projects on home page
const PREVIEW_PROJECTS = PROJECTS.slice(0, 3);

const QUICK_LINKS = [
  { href: "/projects",     labelEn: "Projects",      labelZh: "專案",   descEn: "Technical Projects",         descZh: "技術專案實錄" },
  { href: "/timeline",     labelEn: "Timeline",       labelZh: "時間軸", descEn: "Experience Timeline",         descZh: "經歷時間軸" },
  { href: "/certificates", labelEn: "Certificates",   labelZh: "認證",   descEn: "Professional Certificates",   descZh: "專業認證" },
  { href: "/contact",      labelEn: "Contact",        labelZh: "聯絡",   descEn: "Contact & Social",            descZh: "聯絡與社群" },
];

export default function Home() {
  const { lang, setLang } = useLang();
  const isEn = lang === "en";
  const galleryRef = useRef(null);
  const galleryInView = useInView(galleryRef, { once: true });

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <Cursor />
      <Nav lang={lang} setLang={setLang} />
      <Hero />

      {/* Divider */}
      <div style={{ height: 1, background: "var(--border)", margin: "0 max(32px, 4vw)" }} />

      {/* Mission Gallery — 3-card preview */}
      <section
        ref={galleryRef}
        style={{ padding: "100px max(32px, 4vw)" }}
      >
        {/* Section header */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            marginBottom: 64,
            borderBottom: "1px solid var(--border)",
            paddingBottom: 24,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 9,
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "var(--muted)",
                marginBottom: 10,
                fontWeight: 500,
              }}
            >
              — 01 / {isEn ? "Selected Works" : "精選作品"}
            </div>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(36px, 4vw, 60px)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "var(--fg)",
                lineHeight: 1,
              }}
            >
              {isEn ? "Mission Gallery" : "任務展示"}
            </h2>
          </div>
          <Link
            href="/projects"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--muted)",
              borderBottom: "1px solid rgba(13,11,9,0.14)",
              paddingBottom: 2,
              textDecoration: "none",
            }}
          >
            {isEn ? "View All Projects" : "查看全部"}
          </Link>
        </div>

        {/* Cards grid */}
        <div className="grid-3">
          {PREVIEW_PROJECTS.map((p, i) => {
            const content = isEn ? p.en : p.zh;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={galleryInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
                style={{ display: "flex", flexDirection: "column", gap: 14 }}
                className="group"
              >
                {/* Image */}
                <div
                  style={{
                    width: "100%",
                    aspectRatio: "16/10",
                    overflow: "hidden",
                    background: "var(--bg2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={content.title}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        filter: "saturate(0.9)",
                        transition: "transform 0.6s ease",
                      }}
                      className="group-hover:scale-105"
                    />
                  ) : (
                    <span
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: 28,
                        color: "var(--muted)",
                        fontStyle: "italic",
                        padding: 24,
                        textAlign: "center",
                      }}
                    >
                      {content.title}
                    </span>
                  )}
                </div>

                {/* Meta */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 9,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "var(--accent)",
                      fontWeight: 500,
                    }}
                  >
                    {p.tags.join(" · ")}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: 13,
                      color: "var(--muted)",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Title */}
                <div
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: 22,
                    fontWeight: 700,
                    color: "var(--fg)",
                    lineHeight: 1.2,
                  }}
                >
                  {content.title}
                </div>

                {/* Desc */}
                <div
                  style={{
                    fontSize: 13,
                    color: "var(--muted)",
                    lineHeight: 1.7,
                  }}
                >
                  {content.desc}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Dark quote strip */}
      <div
        style={{
          background: "var(--fg)",
          color: "var(--bg)",
          padding: "60px max(32px, 4vw)",
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: 80,
          alignItems: "center",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(22px, 2.5vw, 36px)",
            fontWeight: 300,
            fontStyle: "italic",
            lineHeight: 1.5,
            color: "var(--bg)",
          }}
        >
          {isEn
            ? '"Bridging digital simulation and physical reality — one twin at a time."'
            : '「在數位模擬與現實之間，搭一座橋 — 一個孿生，一步一步。」'}
        </p>
        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <div
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: 17,
              fontWeight: 600,
              color: "var(--bg)",
              marginBottom: 6,
            }}
          >
            LIN, SHU-JEN
          </div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 8,
              letterSpacing: "0.2em",
              color: "rgba(245,241,235,0.5)",
              textTransform: "uppercase",
            }}
          >
            Systems Architect · NCHU × MSI × NVIDIA
          </div>
        </div>
      </div>

      {/* Explore links */}
      <section style={{ padding: "80px max(32px, 4vw)" }}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(28px, 4vw, 48px)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "var(--fg)",
            marginBottom: 40,
          }}
        >
          {isEn ? "Explore" : "探索"}
        </motion.h2>

        <div className="grid-2">
          {QUICK_LINKS.map((link, i) => (
            <Link href={link.href} key={link.href} style={{ textDecoration: "none" }}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ backgroundColor: "var(--bg2)" }}
                style={{
                  background: "var(--bg)",
                  padding: "32px 28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  transition: "background 0.25s",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 9,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "var(--accent)",
                    fontWeight: 500,
                  }}
                >
                  {isEn ? link.labelEn : link.labelZh}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: 22,
                    fontWeight: 700,
                    color: "var(--fg)",
                  }}
                >
                  {isEn ? link.descEn : link.descZh}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 10,
                    color: "var(--muted)",
                    marginTop: 8,
                  }}
                >
                  {isEn ? "Explore →" : "探索 →"}
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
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
        <span style={{ color: "var(--accent)" }}>©</span> 2026 LIN, SHU-JEN —{" "}
        <span style={{ color: "var(--accent)" }}>SYSTEMS ARCHITECT</span>
      </footer>
    </div>
  );
}
