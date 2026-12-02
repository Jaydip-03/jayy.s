"use client";

import { motion } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";
import {
  DieCutSticker,
  SpideyBurstSticker,
  SpiderSenseZap,
} from "@/components/ui/StickerKit";

export default function ProjectHeader() {
  const { isSpideyMode } = useTheme();
  const accentColor = isSpideyMode ? "#e23636" : "#d97706";

  return (
    <div className="grid gap-6 border-b border-zinc-200/90 pb-7 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-12">
      <div className="max-w-2xl">
        <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-zinc-600">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: isSpideyMode ? "#e23636" : "#3b82f6" }}
          />
          Featured Work
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: isSpideyMode ? "#006fb9" : "#3b82f6" }}
          />
        </div>

        <h2 className="mt-4 font-display text-4xl font-normal leading-[1.02] tracking-[-0.045em] text-zinc-950 sm:text-5xl md:text-6xl">
          Selected projects.
          {isSpideyMode && <SpiderSenseZap className="ml-2 -translate-y-3" />}
          <span className="block font-display italic text-zinc-500">
            Built to solve{" "}
            <span className="relative inline-block text-zinc-700">
              real problems.
              <svg
                aria-hidden="true"
                viewBox="0 0 240 16"
                fill="none"
                className="pointer-events-none absolute -bottom-1.5 left-0 h-3.5 w-full overflow-visible"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M3 10 C 58 4, 152 13, 236 6"
                  stroke={accentColor}
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 0.85 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
            </span>
          </span>
        </h2>

        <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-600 sm:text-base">
          A concise archive of full-stack applications, frontend experiments,
          and research-led systems from my engineering journey.
        </p>
      </div>

      <div className="flex flex-col items-start gap-3 md:items-end md:mb-1">
        <div className="flex items-center gap-2.5">
          {isSpideyMode ? (
            <SpideyBurstSticker label="THWIP! 🕸️" sub="BUGLE ARCHIVE" rotate={4} />
          ) : (
            <DieCutSticker rotate={-3} bgClass="bg-zinc-950 text-amber-300">
              <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.16em]">
                JAVA 21 // BUILT
              </span>
            </DieCutSticker>
          )}
        </div>

        <p className="border-l border-zinc-200 pl-4 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
          04 selected systems<br />
          2024 — 2025
        </p>
      </div>
    </div>
  );
}
