"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useLang } from "@/app/providers";

interface GlitchChar {
  char: string;
  tx: number;
  delay: number;
}

function GlitchText({ text }: { text: string }) {
  const [chars, setChars] = useState<GlitchChar[]>([]);

  useEffect(() => {
    setChars(
      text.split("").map((char) => ({
        char,
        tx: (Math.random() - 0.5) * 10,
        delay: Math.random() * 2,
      }))
    );
  }, [text]);

  if (chars.length === 0) return <span>{text}</span>;

  return (
    <>
      {chars.map((c, i) => (
        <motion.span
          key={i}
          animate={{ translateX: [0, c.tx, 0], opacity: [1, 0.8, 1] }}
          transition={{ duration: 0.3, delay: i * 0.02, repeat: Infinity, repeatDelay: 2 + c.delay }}
          className="inline-block"
        >
          {c.char === " " ? " " : c.char}
        </motion.span>
      ))}
    </>
  );
}

export default function NotFound() {
  const { lang } = useLang();
  const isEn = lang === "en";

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--bg)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Watermark */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
          userSelect: "none",
        }}
      >
        <span
          style={{
            fontSize: "22vw",
            fontFamily: "var(--font-serif)",
            fontWeight: 900,
            color: "rgba(13,11,9,0.03)",
            whiteSpace: "nowrap",
            lineHeight: 1,
            letterSpacing: "-0.05em",
          }}
        >
          404
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
        style={{ position: "relative", zIndex: 10, textAlign: "center" }}
      >
        <h1
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(6rem, 18vw, 12rem)",
            fontWeight: 700,
            lineHeight: 1,
            color: "rgba(29,78,216,0.12)",
            letterSpacing: "-0.04em",
            marginBottom: 24,
          }}
        >
          <GlitchText text="404" />
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}
        >
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 13,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--accent)",
            }}
          >
            <GlitchText text="PAGE_NOT_FOUND" />
          </p>

          <p
            style={{
              fontSize: 14,
              color: "var(--muted)",
              maxWidth: 320,
              lineHeight: 1.6,
            }}
          >
            {isEn
              ? "This page has been removed from the digital twin."
              : "此頁面已從數位孿生中移除。"}
          </p>

          <Link
            href="/"
            style={{
              marginTop: 24,
              display: "inline-block",
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--bg)",
              background: "var(--fg)",
              padding: "14px 36px",
              textDecoration: "none",
            }}
          >
            <GlitchText text="RETURN_TO_BASE" />
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
