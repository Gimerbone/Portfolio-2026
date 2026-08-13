"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

interface Props {
  src?: string;
  alt: string;
  shot: string;
  name: string;
  // "panel" (default): fills the height of its grid row, edge-to-edge — used by featured project cards.
  // "card": fixed 4:3 aspect ratio, rounded, contain-fit — used by research cards.
  variant?: "panel" | "card";
}

function ExpandHintIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
    </svg>
  );
}

const DOTS = ["#FF5F57", "#FFBD2E", "#28C840"] as const;

function ChromeBar({ lightbox = false }: { lightbox?: boolean }) {
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      gap: 6,
      padding: lightbox ? "10px 16px" : "9px 14px",
      borderBottom: "1px solid rgba(255,255,255,0.05)",
      flexShrink: 0,
      background: "rgba(0,0,0,0.18)",
    }}>
      {DOTS.map((c) => (
        <span key={c} style={{ width: 9, height: 9, borderRadius: "50%", background: c, opacity: 0.6, flexShrink: 0 }} />
      ))}
      <span style={{ marginLeft: 8, flex: 1, height: 15, background: "rgba(255,255,255,0.06)", borderRadius: 4 }} />
    </div>
  );
}

export default function ProjectImage({ src, alt, shot, name, variant = "panel" }: Props) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const isCard = variant === "card";

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <div
        className={`project-shot${src ? " has-image" : ""}`}
        style={{
          position: "relative",
          background: isCard ? "#211B15" : "#1A140F",
          display: "flex",
          flexDirection: "column",
          ...(isCard
            ? { aspectRatio: "4/3", borderRadius: 12, overflow: "hidden", border: "1px solid rgba(239,230,213,0.08)" }
            : { borderLeft: "1px solid rgba(38,32,26,0.08)", minHeight: 230 }),
        }}
      >
        <ChromeBar />

        {src ? (
          <div
            role="button"
            tabIndex={0}
            onClick={() => setOpen(true)}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setOpen(true); }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{ position: "relative", flex: 1, cursor: "pointer", outline: "none" }}
            aria-label={`Expand screenshot of ${name}`}
          >
            <Image
              src={src}
              alt={alt}
              fill
              sizes={isCard ? "(max-width: 900px) 100vw, 440px" : "(max-width: 768px) 100vw, 460px"}
              style={
                isCard
                  ? { objectFit: "contain", padding: 10 }
                  : { objectFit: "cover", objectPosition: "top center" }
              }
            />

            {/* bottom fade */}
            <div style={{
              position: "absolute",
              bottom: 0, left: 0, right: 0,
              height: 52,
              background: "linear-gradient(to top, rgba(26,20,15,0.55), transparent)",
              pointerEvents: "none",
              zIndex: 1,
            }} />

            {/* expand hint icon */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                bottom: 13,
                right: 13,
                color: "white",
                opacity: hovered ? 1 : 0.6,
                filter: "drop-shadow(0 1px 6px rgba(0,0,0,1)) drop-shadow(0 0 3px rgba(0,0,0,0.9))",
                transition: "opacity .2s ease",
                pointerEvents: "none",
                zIndex: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ExpandHintIcon />
            </div>
          </div>
        ) : (
          <div style={{ display: "grid", placeItems: "center", flex: 1, minHeight: 180 }}>
            <span style={{
              fontFamily: "'JetBrains Mono',monospace",
              fontSize: 11,
              color: "rgba(239,230,213,0.2)",
              letterSpacing: ".04em",
            }}>
              [ {shot} ]
            </span>
          </div>
        )}
      </div>

      {open && src && (
        <div
          className="project-lightbox"
          onClick={close}
          aria-modal="true"
          role="dialog"
          aria-label={`${name} screenshot`}
        >
          <button onClick={close} className="project-lightbox-close" aria-label="Close">×</button>

          <p style={{
            fontFamily: "'JetBrains Mono',monospace",
            fontSize: 11,
            color: "rgba(239,230,213,0.38)",
            letterSpacing: ".1em",
            textTransform: "uppercase",
            margin: "0 0 14px",
          }}>
            {name}
          </p>

          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              borderRadius: 14,
              overflow: "hidden",
              boxShadow: "0 48px 96px -12px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,255,255,0.07)",
              display: "flex",
              flexDirection: "column",
              maxWidth: "90vw",
            }}
          >
            <ChromeBar lightbox />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={alt}
              style={{ display: "block", maxWidth: "88vw", maxHeight: "74vh", objectFit: "contain" }}
            />
          </div>

          <p style={{
            fontFamily: "'JetBrains Mono',monospace",
            fontSize: 11,
            color: "rgba(239,230,213,0.22)",
            letterSpacing: ".04em",
            margin: "14px 0 0",
          }}>
            click anywhere or esc to close
          </p>
        </div>
      )}
    </>
  );
}
