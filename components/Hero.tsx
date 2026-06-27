"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/app/providers";

const CHIPS_BLUE = ["Embodied AI", "Agentic AI", "Generative AI", "Digital Twins"];
const CHIPS_GRAY = ["DGX Spark", "Isaac Sim", "ROS2", "Omniverse"];

const STATS = [
  { val: "8+",  labelEn: "Certificates",    labelZh: "認證數量" },
  { val: "GTC", labelEn: "2026 Exhibitor",  labelZh: "2026 展出者" },
  { val: "BAIR",labelEn: "Berkeley Visit",  labelZh: "Berkeley 訪問" },
  { val: "MSI", labelEn: "Partnership",     labelZh: "微星合作" },
];

const TAGS = [
  { label: "Embodied AI",    blue: true },
  { label: "Agentic AI",     blue: true },
  { label: "Generative AI",  blue: true },
  { label: "Digital Twins",  blue: false },
  { label: "ROS2",           blue: false },
];

export default function Hero() {
  const { lang } = useLang();
  const isEn = lang === "en";
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section
      ref={ref}
      className="hero-grid overflow-x-hidden"
      style={{
        minHeight: "100vh",
        paddingLeft: "max(32px, 4vw)",
        paddingRight: "max(32px, 4vw)",
        paddingTop: 120,
        paddingBottom: 80,
        alignItems: "center",
        background: "var(--bg)",
      }}
    >
      {/* LEFT */}
      <div className="flex flex-col min-w-0">
        {/* Overline */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "var(--muted)",
            marginBottom: 28,
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontWeight: 500,
          }}
        >
          <span
            style={{ width: 28, height: 1.5, background: "var(--accent)", flexShrink: 0 }}
          />
          {isEn ? "Systems Architect · Digital Twins" : "系統架構師 · 數位孿生"}
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(52px, 7vw, 92px)",
            fontWeight: 700,
            lineHeight: 0.9,
            letterSpacing: "-0.025em",
            color: "var(--fg)",
            marginBottom: 32,
          }}
        >
          LIN,
          <br />
          <em style={{ fontStyle: "italic", fontWeight: 300, color: "var(--accent)" }}>Shu-Jen</em>
        </motion.h1>

        {/* Desc */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            fontSize: 15,
            lineHeight: 1.75,
            color: "var(--muted)",
            maxWidth: 440,
            marginBottom: 32,
          }}
        >
          {isEn
            ? "Pioneering Digital Twins, Embodied AI & Agentic AI infrastructure. NVIDIA GTC 2026 Exhibitor recognized by Jensen Huang. Partnering with MSI Innovation Center on next-generation autonomous robotics and generative AI research."
            : "開創數位孿生、具身 AI 與 Agentic AI 基礎架構。NVIDIA GTC 2026 展出者，獲黃仁勳親筆肯定。與微星創新前瞻中心共同推進次世代自主機器人與生成式 AI 研究。"}
        </motion.p>

        {/* Chips */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 40 }}
        >
          {CHIPS_BLUE.map((c) => (
            <span
              key={c}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 9,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                border: "1px solid rgba(29,78,216,0.3)",
                padding: "7px 14px",
                color: "var(--accent)",
                background: "var(--accent-bg)",
                fontWeight: 500,
              }}
            >
              {c}
            </span>
          ))}
          {CHIPS_GRAY.map((c) => (
            <span
              key={c}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 9,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                border: "1px solid var(--border)",
                padding: "7px 14px",
                color: "var(--muted)",
                fontWeight: 500,
              }}
            >
              {c}
            </span>
          ))}
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}
        >
          <motion.a
            href="/projects"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              background: "var(--fg)",
              color: "var(--bg)",
              padding: "14px 36px",
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            {isEn ? "View Projects" : "查看專案"}
          </motion.a>
          <motion.a
            href="/timeline"
            whileHover={{ x: 4 }}
            style={{
              fontSize: 12,
              fontWeight: 500,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "var(--muted)",
              borderBottom: "1px solid rgba(13,11,9,0.2)",
              padding: "14px 4px",
              textDecoration: "none",
            }}
          >
            {isEn ? "View Timeline →" : "查看時間軸 →"}
          </motion.a>
        </motion.div>
      </div>

      {/* RIGHT — Profile card (hidden on mobile) */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
        className="hero-profile-card"
        style={{
          background: "var(--bg2)",
          border: "1px solid var(--border)",
          padding: 32,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
        }}
      >
        {/* Avatar */}
        <div
          style={{
            width: 88,
            height: 88,
            borderRadius: "50%",
            overflow: "hidden",
            border: "2px solid rgba(13,11,9,0.06)",
            flexShrink: 0,
          }}
        >
          <img
            src="/assets/profile.jpg"
            alt="LIN SHU-JEN"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
          />
        </div>

        <div
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: 22,
            fontWeight: 700,
            color: "var(--fg)",
            textAlign: "center",
          }}
        >
          LIN, SHU-JEN
        </div>

        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 9,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "var(--muted)",
            textAlign: "center",
            fontWeight: 500,
          }}
        >
          {isEn ? "Systems Architect · NCHU" : "系統架構師 · 中興大學"}
        </div>

        <div style={{ width: "100%", height: 1, background: "var(--border)" }} />

        {/* Stats 2×2 */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 1,
            width: "100%",
            background: "var(--border)",
          }}
        >
          {STATS.map((s) => (
            <div key={s.val} style={{ background: "var(--bg)", padding: 16, textAlign: "center" }}>
              <div
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: 22,
                  fontWeight: 700,
                  color: "var(--fg)",
                }}
              >
                {s.val}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 8,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--muted)",
                  marginTop: 3,
                  fontWeight: 500,
                }}
              >
                {isEn ? s.labelEn : s.labelZh}
              </div>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, justifyContent: "center" }}>
          {TAGS.map((t) => (
            <span
              key={t.label}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 8,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                padding: "5px 10px",
                border: t.blue ? "1px solid rgba(29,78,216,0.25)" : "1px solid var(--border)",
                color: t.blue ? "var(--accent)" : "var(--muted)",
                background: t.blue ? "var(--accent-bg)" : "transparent",
                fontWeight: 500,
              }}
            >
              {t.label}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
