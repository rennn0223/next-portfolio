"use client";
import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useInView, AnimatePresence } from "framer-motion";
import { useLang } from "@/app/providers";
import Nav from "@/components/Nav";
import Cursor from "@/components/Cursor";
import { PROJECTS } from "@/lib/data";

function TiltCard({
  project,
  lang,
  index,
}: {
  project: (typeof PROJECTS)[0];
  lang: "en" | "zh";
  index: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null); // for useInView
  const tiltRef = useRef<HTMLDivElement>(null);      // for mouse tilt
  const [expanded, setExpanded] = useState(false);
  const inView = useInView(containerRef, { once: true, margin: "-80px" });
  const content = lang === "en" ? project.en : project.zh;
  const isEn = lang === "en";

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 180, damping: 22 });
  const sy = useSpring(my, { stiffness: 180, damping: 22 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-6, 6]);
  const glowX = useTransform(sx, [-0.5, 0.5], ["0%", "100%"]);
  const glowY = useTransform(sy, [-0.5, 0.5], ["0%", "100%"]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tiltRef.current) return;
    const r = tiltRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
      style={{ perspective: 1200 }}
    >
      <motion.div
        ref={tiltRef}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        onClick={() => setExpanded(!expanded)}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          background: "var(--bg2)",
          border: "1px solid var(--border)",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          cursor: "pointer",
          position: "relative",
          overflow: "hidden",
        }}
        className="group"
      >
        {/* Spotlight */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none z-10 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${glowX} ${glowY}, rgba(29,78,216,0.06) 0%, transparent 60%)`,
          }}
        />

        {/* Image */}
        <div style={{ height: 220, overflow: "hidden", background: "var(--bg3)", position: "relative", flexShrink: 0 }}>
          {project.image ? (
            <img
              src={project.image}
              alt={content.title}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: "saturate(0.88)",
                transition: "transform 0.7s ease",
              }}
              className="group-hover:scale-105"
            />
          ) : (
            <div
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: 32,
                  color: "var(--muted)",
                  fontStyle: "italic",
                  padding: 24,
                  textAlign: "center",
                }}
              >
                {content.title}
              </span>
            </div>
          )}
          {/* Tags overlay */}
          <div
            style={{
              position: "absolute",
              top: 16,
              left: 16,
              display: "flex",
              gap: 6,
              flexWrap: "wrap",
              zIndex: 2,
            }}
          >
            {project.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 9,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--accent)",
                  border: "1px solid rgba(29,78,216,0.35)",
                  background: "rgba(245,241,235,0.88)",
                  backdropFilter: "blur(4px)",
                  padding: "4px 10px",
                  fontWeight: 500,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Content */}
        <div
          style={{
            padding: "24px 28px 28px",
            display: "flex",
            flexDirection: "column",
            gap: 12,
            flex: 1,
            position: "relative",
            zIndex: 20,
          }}
        >
          <h3
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: 22,
              fontWeight: 700,
              color: "var(--fg)",
              lineHeight: 1.2,
            }}
          >
            {content.title}
          </h3>

          <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.7 }}>
            {content.desc}
          </p>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                style={{ overflow: "hidden" }}
              >
                <div
                  style={{
                    paddingTop: 16,
                    borderTop: "1px solid var(--border)",
                    fontSize: 13,
                    color: "var(--muted)",
                    lineHeight: 1.75,
                  }}
                >
                  {content.more}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: "auto", paddingTop: 8 }}>
            {project.pdf && (
              <a
                href={project.pdf}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "var(--accent)",
                  border: "1px solid rgba(29,78,216,0.25)",
                  padding: "8px 16px",
                  textDecoration: "none",
                  transition: "background 0.2s, border-color 0.2s",
                }}
              >
                {isEn ? "View PDF →" : "查看PDF →"}
              </a>
            )}
            <button
              onClick={(e) => { e.stopPropagation(); setExpanded(!expanded); }}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--muted)",
                border: "1px solid var(--border)",
                padding: "8px 16px",
                background: "transparent",
                cursor: "pointer",
                transition: "background 0.2s, color 0.2s",
              }}
            >
              {expanded
                ? (isEn ? "Collapse" : "收合")
                : (isEn ? "Read More →" : "閱讀更多 →")}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ProjectsPage() {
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
        {/* Page header */}
        <div style={{ marginBottom: 72 }}>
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
            {isEn ? "Selected Works" : "精選作品"}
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
            {isEn ? "Mission Gallery" : "任務展示"}
          </motion.h1>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((p, i) => (
            <TiltCard key={i} project={p} lang={lang} index={i} />
          ))}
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
