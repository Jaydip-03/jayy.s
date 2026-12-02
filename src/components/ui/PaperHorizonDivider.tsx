"use client";

import { useTheme } from "@/context/ThemeContext";

export default function PaperHorizonDivider() {
  const { isSpideyMode } = useTheme();

  return (
    <div
      aria-hidden="true"
      className="relative z-20 h-8 sm:h-10 w-full overflow-hidden bg-black select-none"
    >
      <svg
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <path
          d="M0,26 C420,4 1020,38 1440,14 L1440,40 L0,40 Z"
          fill="#f5f5f0"
        />
        <path
          d="M0,26 C420,4 1020,38 1440,14"
          fill="none"
          stroke={isSpideyMode ? "rgba(226,54,54,0.35)" : "rgba(217,119,6,0.28)"}
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}
