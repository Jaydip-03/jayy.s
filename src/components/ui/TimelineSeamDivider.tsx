"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";
import Container from "@/components/ui/Container";

const STATIONS_NORMAL = [
  { year: "2021", label: "B.Tech IT", status: "done" },
  { year: "2024", label: "JSpiders · Java", status: "done" },
  { year: "2026", label: "Robowaves", status: "active" },
] as const;

const STATIONS_SPIDEY = [
  { year: "2021", label: "Origin // B.Tech", status: "done" },
  { year: "2024", label: "Training // JVM", status: "done" },
  { year: "2026", label: "Active // Robowaves", status: "active" },
] as const;

export default function TimelineSeamDivider() {
  const { isSpideyMode } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const stations = isSpideyMode ? STATIONS_SPIDEY : STATIONS_NORMAL;

  const lineStart = isSpideyMode ? "#006fb9" : "#d97706";
  const lineEnd = isSpideyMode ? "#e23636" : "#34d399";

  return (
    <div
      aria-hidden="true"
      className="relative z-20 w-full overflow-hidden bg-black select-none"
    >
      {/* Top Paper Strip (#f5f5f0) dipping into Black via curved SVG */}
      <div className="relative h-10 sm:h-12 bg-[#f5f5f0]">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage: "radial-gradient(#18181b 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <svg
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-full w-full"
        >
          <path
            d="M0,18 C360,46 1080,0 1440,26 L1440,48 L0,48 Z"
            fill="#000000"
          />
          <path
            d="M0,18 C360,46 1080,0 1440,26"
            fill="none"
            stroke={isSpideyMode ? "rgba(226,54,54,0.38)" : "rgba(251,191,36,0.28)"}
            strokeWidth="1.25"
          />
        </svg>
      </div>

      {/* Subway / Git-Timeline Station Track */}
      <Container className="relative py-5 sm:py-6">
        <div className="relative flex items-center justify-between gap-4">
          {/* Animated connecting rail */}
          <div className="pointer-events-none absolute left-4 right-4 top-1/2 -translate-y-1/2 h-[2px] bg-white/[0.08] overflow-hidden rounded-full">
            <motion.div
              className="h-full w-full origin-left rounded-full"
              style={{
                background: `linear-gradient(90deg, ${lineStart}, ${lineEnd})`,
              }}
              initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          {/* Station Nodes */}
          {stations.map((station, idx) => {
            const isActive = station.status === "active";

            return (
              <motion.div
                key={station.year}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.45, delay: idx * 0.12 }}
                className="relative z-10 flex items-center gap-2.5 rounded-full border border-white/10 bg-[#09090b] px-3 py-1.5 shadow-[0_6px_20px_rgba(0,0,0,0.65)]"
              >
                <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                  {isActive && !prefersReducedMotion && (
                    <span
                      className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
                      style={{ backgroundColor: lineEnd }}
                    />
                  )}
                  <span
                    className="relative h-2 w-2 rounded-full"
                    style={{
                      backgroundColor: isActive ? lineEnd : lineStart,
                    }}
                  />
                </span>

                <div className="flex items-baseline gap-1.5">
                  <span className="font-mono text-[10px] font-semibold text-white/90">
                    {station.year}
                  </span>
                  <span className="hidden sm:inline font-mono text-[9.5px] uppercase tracking-[0.14em] text-zinc-400">
                    {station.label}
                  </span>
                </div>
              </motion.div>
            );
          })}

          {/* Handwritten margin note on wide screens */}
          <span
            className={`hidden lg:inline-block font-handwritten text-base -rotate-2 ${
              isSpideyMode ? "text-sky-400/80" : "text-amber-300/75"
            }`}
          >
            chapter 02 ↓
          </span>
        </div>
      </Container>
    </div>
  );
}
