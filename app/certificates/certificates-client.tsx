"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useLang } from "@/app/providers";
import type { Cert } from "@/lib/data";

function CertCard({
  cert,
  lang,
  index,
  onPreview,
}: {
  cert: Cert;
  lang: "en" | "zh";
  index: number;
  onPreview: (src: string) => void;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const isEn = lang === "en";

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.2, 0.8, 0.2, 1] }}
      whileHover={{ y: -3 }}
      style={{
        background: "var(--bg2)",
        border: "1px solid var(--border)",
        borderLeft: `3px solid ${cert.tagColor}`,
        padding: "28px 24px",
        display: "flex",
        flexDirection: "column",
        gap: 14,
      }}
    >
      {/* Tag badge */}
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 9,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          padding: "5px 12px",
          border: `1px solid ${cert.tagColor}35`,
          color: cert.tagColor,
          background: `${cert.tagColor}12`,
          width: "fit-content",
          fontWeight: 500,
        }}
      >
        {cert.tag}
      </div>

      <h3
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: 21,
          fontWeight: 700,
          color: "var(--fg)",
          lineHeight: 1.2,
        }}
      >
        {cert.title}
      </h3>

      <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.75, flex: 1 }}>
        {isEn ? cert.en : cert.zh}
      </p>

      {cert.type === "link" ? (
        <a
          href={cert.href}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "var(--accent)",
            border: "1px solid rgba(29,78,216,0.25)",
            padding: "10px 16px",
            textAlign: "center",
            textDecoration: "none",
            display: "block",
            transition: "background 0.2s",
          }}
        >
          {isEn ? cert.btnEn : cert.btnZh}
        </a>
      ) : (
        <button
          onClick={() => cert.image && onPreview(cert.image)}
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "var(--accent)",
            border: "1px solid rgba(29,78,216,0.25)",
            padding: "10px 16px",
            textAlign: "center",
            background: "transparent",
            cursor: "pointer",
            width: "100%",
            transition: "background 0.2s",
          }}
        >
          {isEn ? cert.btnEn : cert.btnZh}
        </button>
      )}
    </motion.div>
  );
}

export default function CertificatesClient({ certs }: { certs: Cert[] }) {
  const { lang } = useLang();
  const isEn = lang === "en";
  const titleRef = useRef(null);
  const inView = useInView(titleRef, { once: true });
  const [preview, setPreview] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("ALL");
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  // Modal behavior: Escape closes, background scroll locks, focus moves to the close button
  useEffect(() => {
    if (!preview) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreview(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [preview]);

  const categories = ["ALL", ...Array.from(new Set(certs.map((c) => c.category)))];

  const filtered = activeCategory === "ALL"
    ? certs
    : certs.filter((c) => c.category === activeCategory);

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>

      <section
        style={{
          paddingTop: 120,
          paddingBottom: 100,
          paddingLeft: "max(32px, 4vw)",
          paddingRight: "max(32px, 4vw)",
        }}
      >
        {/* Header */}
        <div style={{ marginBottom: 56 }}>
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
            {isEn ? "Verified Credentials" : "已驗證資格"}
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
            {isEn ? "Certificates" : "專業認證"}
          </motion.h1>
        </div>

        {/* Category filter */}
        <div style={{ display: "flex", gap: 8, marginBottom: 52, flexWrap: "wrap" }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 9,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                padding: "8px 18px",
                border: activeCategory === cat
                  ? "1px solid var(--accent)"
                  : "1px solid var(--border)",
                color: activeCategory === cat ? "var(--accent)" : "var(--muted)",
                background: activeCategory === cat ? "var(--accent-bg)" : "transparent",
                cursor: "pointer",
                fontWeight: 500,
                transition: "all 0.2s",
              }}
            >
              {cat === "ALL" ? (isEn ? "All" : "全部") : cat}
            </button>
          ))}
        </div>

        <motion.div layout className="certs-grid">
          <AnimatePresence>
            {filtered.map((c, i) => (
              <CertCard key={c.title} cert={c} lang={lang} index={i} onPreview={setPreview} />
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* PDF / image modal */}
      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setPreview(null)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(13,11,9,0.8)",
              backdropFilter: "blur(16px)",
              zIndex: 9999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 24,
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={isEn ? "Certificate preview" : "證書預覽"}
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.88, opacity: 0 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              style={{ position: "relative", maxWidth: 800, width: "100%" }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                ref={closeBtnRef}
                onClick={() => setPreview(null)}
                aria-label={isEn ? "Close preview" : "關閉預覽"}
                style={{
                  position: "absolute",
                  top: -16,
                  right: -16,
                  width: 36,
                  height: 36,
                  background: "var(--accent)",
                  color: "#fff",
                  border: "none",
                  borderRadius: "50%",
                  cursor: "pointer",
                  fontSize: 18,
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 10,
                }}
              >
                ×
              </button>
              {preview.endsWith(".pdf") ? (
                <div>
                  <embed
                    src={preview}
                    type="application/pdf"
                    style={{
                      width: "100%",
                      height: "72vh",
                      border: "2px solid rgba(29,78,216,0.35)",
                    }}
                  />
                  {/* Embedded PDFs render blank on most mobile browsers — always offer a direct link */}
                  <a
                    href={preview}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "block",
                      marginTop: 12,
                      fontFamily: "var(--font-mono)",
                      fontSize: 10,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#fff",
                      background: "var(--accent)",
                      padding: "12px 16px",
                      textAlign: "center",
                      textDecoration: "none",
                    }}
                  >
                    {isEn ? "Open PDF in new tab ↗" : "在新分頁開啟 PDF ↗"}
                  </a>
                </div>
              ) : (
                <img
                  src={preview}
                  alt="Certificate preview"
                  style={{
                    width: "100%",
                    border: "2px solid rgba(29,78,216,0.35)",
                  }}
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
