"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLang } from "@/app/providers";
import type { TimelineEvent } from "@/lib/data";

function TimelineEntry({
  event,
  lang,
  index,
  isLast,
}: {
  event: TimelineEvent;
  lang: "en" | "zh";
  index: number;
  isLast: boolean;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const content = lang === "en" ? event.en : event.zh;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.2, 0.8, 0.2, 1] }}
      style={{
        position: "relative",
        paddingLeft: 40,
        paddingBottom: isLast ? 0 : 48,
        borderLeft: isLast ? "2px solid transparent" : "2px solid var(--border)",
      }}
    >
      {/* Dot */}
      <div
        style={{
          position: "absolute",
          left: -9,
          top: 4,
          width: 16,
          height: 16,
          borderRadius: "50%",
          background: "var(--bg)",
          border: "2px solid var(--accent)",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 3,
            borderRadius: "50%",
            background: "var(--accent)",
          }}
        />
      </div>

      {/* Date */}
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 10,
          fontWeight: 500,
          letterSpacing: "0.15em",
          color: "var(--accent)",
          marginBottom: 10,
        }}
      >
        {event.date}
      </div>

      {/* Card */}
      <motion.div
        whileHover={{ x: 4 }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
        style={{
          background: "var(--bg2)",
          border: "1px solid var(--border)",
          padding: "20px 24px",
        }}
      >
        <h3
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: 20,
            fontWeight: 700,
            color: "var(--fg)",
            lineHeight: 1.2,
            marginBottom: 8,
          }}
        >
          {content.title}
        </h3>
        <p
          style={{
            fontSize: 13,
            color: "var(--muted)",
            lineHeight: 1.75,
          }}
        >
          {content.desc}
        </p>
      </motion.div>
    </motion.div>
  );
}

export default function TimelineClient({ events }: { events: TimelineEvent[] }) {
  const { lang } = useLang();
  const isEn = lang === "en";
  const titleRef = useRef(null);
  const inView = useInView(titleRef, { once: true });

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
            {isEn ? "Experience Path" : "經歷路徑"}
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
              marginBottom: 16,
            }}
          >
            {isEn ? "Timeline" : "時間軸"}
          </motion.h1>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              color: "var(--muted)",
              letterSpacing: "0.08em",
            }}
          >
            {isEn ? "Newest to oldest" : "最新到最舊"}
          </p>
        </div>

        {/* Timeline */}
        <div style={{ maxWidth: 760 }}>
          {events.map((e, i) => (
            <TimelineEntry
              key={e.en.title}
              event={e}
              lang={lang}
              index={i}
              isLast={i === events.length - 1}
            />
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
