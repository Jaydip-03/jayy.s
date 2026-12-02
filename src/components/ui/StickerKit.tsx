"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type DieCutStickerProps = {
  children: ReactNode;
  rotate?: number;
  className?: string;
  bgClass?: string;
};

/** Tactile vinyl die-cut sticker with white border, shadow, and hover wiggle. */
export function DieCutSticker({
  children,
  rotate = -4,
  className = "",
  bgClass = "bg-zinc-950 text-white",
}: DieCutStickerProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ rotate }}
      whileHover={prefersReducedMotion ? undefined : { rotate: 0, scale: 1.08, y: -3 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
      transition={{ type: "spring", stiffness: 360, damping: 18 }}
      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-white px-3 py-1.5 shadow-[0_10px_24px_rgba(0,0,0,0.16)] select-none ${bgClass} ${className}`}
    >
      {children}
    </motion.div>
  );
}

/** Spider-Verse comic burst sticker ("THWIP!" / "SPIDEY SENSE!"). */
export function SpideyBurstSticker({
  label = "THWIP!",
  sub = "WEB-SLINGER",
  rotate = 6,
  className = "",
}: {
  label?: string;
  sub?: string;
  rotate?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ rotate }}
      whileHover={prefersReducedMotion ? undefined : { rotate: -2, scale: 1.1, y: -3 }}
      transition={{ type: "spring", stiffness: 360, damping: 16 }}
      className={`relative inline-flex cursor-pointer flex-col items-center rounded-xl border-2 border-white bg-[#e23636] px-3 py-1.5 text-white shadow-[0_10px_26px_rgba(226,54,54,0.35)] select-none ${className}`}
    >
      <span className="font-mono text-[10px] font-black uppercase tracking-[0.18em] leading-none text-yellow-300">
        {label}
      </span>
      <span className="mt-0.5 font-mono text-[7.5px] font-bold uppercase tracking-widest text-white/90 leading-none">
        {sub}
      </span>
    </motion.div>
  );
}

/** Pulsing Spider-Sense zigzag lightning bolts for Spidey Mode headings. */
export function SpiderSenseZap({
  color = "#e23636",
  className = "",
}: {
  color?: string;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.svg
      aria-hidden="true"
      width="26"
      height="22"
      viewBox="0 0 26 22"
      fill="none"
      className={`pointer-events-none inline-block ${className}`}
      animate={
        prefersReducedMotion
          ? undefined
          : { opacity: [0.55, 1, 0.55], scale: [0.95, 1.06, 0.95] }
      }
      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
    >
      <path
        d="M3 14 L8 6 L12 11 L18 3"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 19 L16 13 L19 16 L24 9"
        stroke="#006fb9"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

/** Animated hand-drawn ink oval/circle around key labels. */
export function HandDrawnCircle({
  children,
  color = "#d97706",
  className = "",
}: {
  children: ReactNode;
  color?: string;
  className?: string;
}) {
  return (
    <span className={`relative inline-block px-2 py-0.5 ${className}`}>
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 140 36"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-1.5 -inset-y-1 h-[calc(100%+8px)] w-[calc(100%+12px)] overflow-visible"
      >
        <motion.path
          d="M12 20 C 10 6, 128 3, 134 17 C 139 30, 18 35, 8 22 C 4 17, 18 9, 32 8"
          stroke={color}
          strokeWidth="1.6"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.75 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </span>
  );
}
