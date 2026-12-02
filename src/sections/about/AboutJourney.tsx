"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";
import {
  DieCutSticker,
  SpideyBurstSticker,
  SpiderSenseZap,
} from "@/components/ui/StickerKit";
import { journeyMilestones } from "@/data/journey";
import type { JourneyMilestone } from "@/data/journey";
import { useTheme } from "@/context/ThemeContext";

const SPIDEY_RED = "#e23636";
const SPIDEY_BLUE = "#006fb9";

function JourneyStop({
  milestone,
  index,
  isSpideyMode,
}: {
  milestone: JourneyMilestone;
  index: number;
  isSpideyMode: boolean;
}) {
  const accentColor = isSpideyMode
    ? index % 2 === 0
      ? SPIDEY_RED
      : SPIDEY_BLUE
    : index === 2
    ? "#10b981"
    : "#d97706";

  return (
    <motion.li
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative grid grid-cols-[auto_1fr] gap-x-5 gap-y-0 lg:block"
    >
      {/* Mobile: vertical rail dot */}
      <div className="relative flex flex-col items-center lg:hidden">
        <span
          className="relative z-10 mt-1.5 h-3 w-3 shrink-0 rounded-full ring-4 ring-[#f5f5f0]"
          style={{ backgroundColor: accentColor }}
          aria-hidden="true"
        />
        {index < journeyMilestones.length - 1 ? (
          <span
            className="mt-1 w-px flex-1 bg-neutral-300"
            aria-hidden="true"
          />
        ) : null}
      </div>

      <div className="pb-10 lg:pb-0">
        <p
          className="font-mono text-xs font-semibold tracking-wide lg:mb-3 lg:text-center"
          style={{ color: accentColor }}
        >
          {milestone.year}
        </p>

        {/* Desktop: ringed station dot on the shared gradient rail */}
        <div className="relative hidden lg:mb-6 lg:flex lg:justify-center">
          <span
            className="relative z-10 h-3.5 w-3.5 rounded-full border-2 border-[#f5f5f0] shadow-xs"
            style={{ backgroundColor: accentColor }}
            aria-hidden="true"
          />
        </div>

        {/* Tactile Paper Milestone Card */}
        <div
          className={`group relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/85 p-5 shadow-[0_6px_20px_rgba(24,24,27,0.03)] backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_16px_34px_rgba(24,24,27,0.08)] lg:text-left ${
            isSpideyMode ? "hover:border-[#e23636]/40" : "hover:border-amber-500/40"
          }`}
        >
          {/* Animated top-edge hover accent line */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${
              isSpideyMode ? "bg-[#e23636]" : "bg-amber-500"
            }`}
          />

          <div className="flex items-center justify-between gap-2">
            <p
              className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em]"
              style={{ color: isSpideyMode ? SPIDEY_BLUE : "#71717a" }}
            >
              {isSpideyMode ? `CHAPTER ${milestone.chapter} // LOG` : `CHAPTER ${milestone.chapter}`}
            </p>

            {index === 0 && (
              <span className="font-handwritten text-sm text-amber-700/80 -rotate-2">
                where it clicked
              </span>
            )}
            {index === 2 && (
              <span
                className="font-handwritten text-sm -rotate-2"
                style={{ color: isSpideyMode ? SPIDEY_RED : "#047857" }}
              >
                the turning point ✦
              </span>
            )}
          </div>

          <h3 className="mt-2 font-display text-lg font-normal tracking-[-0.02em] text-neutral-950 sm:text-xl">
            {milestone.title}
          </h3>

          <p className="mt-1 font-mono text-[11px] text-neutral-500">{milestone.subtitle}</p>

          <p className="mt-3 text-[14px] leading-relaxed text-neutral-600">
            {milestone.description}
          </p>
        </div>
      </div>
    </motion.li>
  );
}

export default function AboutJourney() {
  const { isSpideyMode } = useTheme();

  return (
    <section className="relative overflow-hidden bg-[#f5f5f0] py-20 text-neutral-900 md:py-24">
      {/* Subtle Architectural Paper Dot Grid Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage: "radial-gradient(#18181b 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <Container className="relative z-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="max-w-xl"
          >
            <div className="flex items-center gap-2.5">
              {isSpideyMode ? (
                <>
                  <span className="h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: SPIDEY_RED }} />
                  <p className="text-xs font-bold uppercase tracking-[0.28em]" style={{ color: SPIDEY_RED }}>
                    TIMELINE // THE HERO&apos;S JOURNEY
                  </p>
                </>
              ) : (
                <p className="font-mono text-xs font-medium uppercase tracking-[0.28em] text-neutral-500">
                  Journey
                </p>
              )}
            </div>

            <h2 className="mt-4 font-display text-4xl font-normal tracking-[-0.04em] text-neutral-950 sm:text-5xl">
              Before the{" "}
              <span className="relative inline-block font-display italic font-normal text-neutral-600">
                {isSpideyMode ? "suit" : "code"}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 120 14"
                  fill="none"
                  className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full overflow-visible"
                  preserveAspectRatio="none"
                >
                  <motion.path
                    d="M3 9 C 34 3, 86 12, 116 5"
                    stroke={isSpideyMode ? SPIDEY_RED : "#d97706"}
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 0.8 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>
              </span>
              {isSpideyMode && (
                <span
                  className="ml-2 inline-flex items-center gap-1 font-display italic text-2xl sm:text-3xl"
                  style={{ color: SPIDEY_BLUE }}
                >
                  ✦
                  <SpiderSenseZap className="-translate-y-2" />
                </span>
              )}
            </h2>
            <p className="mt-4 text-base leading-8 text-neutral-600">
              {isSpideyMode
                ? "Three developmental chapters — school, university, and the rigorous training that shaped the instincts."
                : "Three chapters — school, college, and the training that turned curiosity into a career."}
            </p>
          </motion.div>

          <div className="flex flex-wrap items-center gap-4">
            {isSpideyMode ? (
              <SpideyBurstSticker label="ORIGIN ARC" sub="3 CHAPTERS" rotate={-3} />
            ) : (
              <DieCutSticker rotate={3} bgClass="bg-white text-zinc-900">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.14em]">
                  3 CHAPTERS ✦
                </span>
              </DieCutSticker>
            )}

            <Link
              href="/experience"
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-neutral-600 transition hover:text-neutral-950"
              style={{ color: isSpideyMode ? SPIDEY_BLUE : undefined }}
            >
              <span>{isSpideyMode ? "Full operational history" : "Full work history"}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="relative mt-14 lg:mt-16"
        >
          {/* Desktop gradient transit rail */}
          <div
            className="pointer-events-none absolute left-[16.666%] right-[16.666%] top-[2.15rem] hidden h-[2px] rounded-full lg:block"
            style={{
              background: isSpideyMode
                ? `linear-gradient(90deg, ${SPIDEY_RED}, ${SPIDEY_BLUE}, ${SPIDEY_RED})`
                : "linear-gradient(90deg, #d97706, #f59e0b, #10b981)",
            }}
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 lg:grid-cols-3 lg:gap-8">
            {journeyMilestones.map((milestone, index) => (
              <JourneyStop
                key={milestone.chapter}
                milestone={milestone}
                index={index}
                isSpideyMode={isSpideyMode}
              />
            ))}
          </ol>
        </motion.div>
      </Container>
    </section>
  );
}
