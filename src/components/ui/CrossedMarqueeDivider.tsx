"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";

export type MarqueeItem = {
  text: string;
  italic?: boolean;
};

type CrossedMarqueeDividerProps = {
  variant?: "dark-to-paper" | "paper-to-dark";
  primaryItems?: MarqueeItem[];
  secondaryItems?: MarqueeItem[];
  note?: string;
  sticker?: string;
};

const DEFAULT_PRIMARY: MarqueeItem[] = [
  { text: "JAVA FULL STACK" },
  { text: "clean architecture", italic: true },
  { text: "SPRING BOOT 3" },
  { text: "real-world systems", italic: true },
  { text: "POSTGRESQL" },
  { text: "pune, india", italic: true },
];

const DEFAULT_SECONDARY: MarqueeItem[] = [
  { text: "NEXT.JS & TYPESCRIPT" },
  { text: "shipping cool stuff", italic: true },
  { text: "SYSTEM DESIGN" },
  { text: "somehow it all comes together", italic: true },
  { text: "OPEN TO ROLES" },
];

const SPIDEY_PRIMARY: MarqueeItem[] = [
  { text: "FRIENDLY NEIGHBORHOOD DEV" },
  { text: "with great code", italic: true },
  { text: "SPIDER-VERSE MODE" },
  { text: "always building", italic: true },
  { text: "PUNE SECTOR" },
];

const SPIDEY_SECONDARY: MarqueeItem[] = [
  { text: "WEB SLINGER // JVM" },
  { text: "zero-downtime deploys", italic: true },
  { text: "FULL STACK CRAFT" },
  { text: "powered by sunflower", italic: true },
  { text: "ON CALL" },
];

function MarqueeTrack({
  items,
  reverse = false,
  duration = 32,
  accentClass = "text-zinc-400",
}: {
  items: MarqueeItem[];
  reverse?: boolean;
  duration?: number;
  accentClass?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  const renderGroup = (prefix: string) => (
    <div className="flex shrink-0 items-center gap-4 pr-4">
      {items.map((item, i) => (
        <span key={`${prefix}-${i}`} className="flex items-center gap-4 whitespace-nowrap">
          <span
            className={
              item.italic
                ? "font-serif italic text-[12.5px] sm:text-[13.5px] tracking-normal font-normal"
                : "font-mono text-[9.5px] sm:text-[10.5px] font-semibold uppercase tracking-[0.2em]"
            }
          >
            {item.text}
          </span>
          <span aria-hidden="true" className={`text-[9px] ${accentClass}`}>
            ✦
          </span>
        </span>
      ))}
    </div>
  );

  if (prefersReducedMotion) {
    return (
      <div className="flex items-center justify-center overflow-hidden">
        {renderGroup("static")}
      </div>
    );
  }

  return (
    <div className="flex w-max select-none">
      <motion.div
        className="flex shrink-0"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
      >
        {renderGroup("a")}
        {renderGroup("b")}
        {renderGroup("c")}
        {renderGroup("d")}
      </motion.div>
    </div>
  );
}

export default function CrossedMarqueeDivider({
  variant = "dark-to-paper",
  primaryItems,
  secondaryItems,
  note = "somehow it all comes together",
}: CrossedMarqueeDividerProps) {
  const { isSpideyMode } = useTheme();

  const topIsDark = variant === "dark-to-paper";
  const trackA = isSpideyMode ? SPIDEY_PRIMARY : (primaryItems ?? DEFAULT_PRIMARY);
  const trackB = isSpideyMode ? SPIDEY_SECONDARY : (secondaryItems ?? DEFAULT_SECONDARY);

  return (
    <div
      aria-hidden="true"
      className="relative z-20 h-20 sm:h-24 w-full overflow-hidden select-none"
    >
      {/* Top Half Background */}
      <div
        className={`absolute inset-x-0 top-0 h-1/2 ${
          topIsDark ? "bg-black" : "bg-[#f5f5f0]"
        }`}
      >
        {!topIsDark && (
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage: "radial-gradient(#18181b 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
        )}
      </div>

      {/* Bottom Half Background */}
      <div
        className={`absolute inset-x-0 bottom-0 h-1/2 ${
          topIsDark ? "bg-[#f5f5f0]" : "bg-black"
        }`}
      >
        {topIsDark && (
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage: "radial-gradient(#18181b 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
        )}
      </div>

      {/* Ribbon 1 — Back Diagonal */}
      <div
        className={`absolute left-1/2 top-1/2 w-[114%] -translate-x-1/2 -translate-y-1/2 -rotate-[1.5deg] py-1.5 border-y shadow-md ${
          isSpideyMode
            ? "bg-[#005896] text-white border-white/20"
            : "bg-[#141416] text-zinc-100 border-white/15"
        }`}
      >
        <MarqueeTrack
          items={trackA}
          duration={34}
          accentClass={isSpideyMode ? "text-sky-200/80" : "text-zinc-400"}
        />
      </div>

      {/* Ribbon 2 — Front Crossing Diagonal */}
      <div
        className={`absolute left-1/2 top-1/2 w-[114%] -translate-x-1/2 -translate-y-1/2 rotate-[1.5deg] py-1.5 border-y shadow-[0_8px_24px_rgba(0,0,0,0.18)] ${
          isSpideyMode
            ? "bg-[#d92b2b] text-white border-white/25"
            : "bg-[#ebe8df] text-zinc-900 border-zinc-950/15"
        }`}
      >
        <MarqueeTrack
          items={trackB}
          reverse
          duration={29}
          accentClass={isSpideyMode ? "text-white/75" : "text-zinc-500"}
        />
      </div>

      {/* Subtle Handwritten Ink Note (Bottom Right) */}
      {note && (
        <div
          className={`pointer-events-none absolute right-6 sm:right-12 bottom-0.5 z-30 hidden lg:flex items-center gap-1.5 ${
            topIsDark
              ? isSpideyMode
                ? "text-[#e23636]"
                : "text-zinc-600"
              : isSpideyMode
              ? "text-sky-300"
              : "text-zinc-400"
          }`}
        >
          <span className="font-handwritten text-base leading-none -rotate-1">
            {note}
          </span>
          <svg width="20" height="16" viewBox="0 0 24 20" fill="none" className="translate-y-0.5">
            <path
              d="M3 2 C 10 3, 16 7, 17 16"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M13 13 L 17 17 L 21 12"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </div>
  );
}
