"use client";

import { motion } from "framer-motion";
import { MapPin, GraduationCap, Briefcase, Code2, Zap } from "lucide-react";
import Container from "@/components/ui/Container";
import { SpiderSenseZap } from "@/components/ui/StickerKit";
import { useTheme } from "@/context/ThemeContext";

const SPIDEY_RED = "#e23636";
const SPIDEY_BLUE = "#006fb9";

const stats = [
  {
    icon: MapPin,
    label: "Based in",
    value: "Pune, India",
    spideyValue: "Pune Sector",
    color: "#e23636",
  },
  {
    icon: GraduationCap,
    label: "Education",
    value: "B.Tech IT, 2025",
    spideyValue: "B.Tech IT · 2025",
    color: "#006fb9",
  },
  {
    icon: Briefcase,
    label: "Currently",
    value: "Intern @ Robowaves",
    spideyValue: "Intern @ Robowaves",
    color: "#a78bfa",
  },
  {
    icon: Code2,
    label: "Focus",
    value: "Java & Spring Boot",
    spideyValue: "JVM & Web Systems",
    color: "#34d399",
  },
  {
    icon: Zap,
    label: "Status",
    value: "Open to work",
    spideyValue: "On Call · Available",
    color: "#fbbf24",
    isLive: true,
  },
];

export default function AboutSnapshot() {
  const { isSpideyMode } = useTheme();

  return (
    <section className="relative overflow-hidden bg-black pb-14 pt-14 text-white md:pb-16 md:pt-16">
      {/* Subtle Atmospheric Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.85) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Top separator */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/[0.08]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      >
        <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-black">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: isSpideyMode ? SPIDEY_RED : "rgba(255,255,255,0.4)" }}
          />
        </span>
      </div>

      <Container className="relative z-10">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="mb-8 flex items-center justify-center gap-3"
        >
          <span className="h-px w-8 bg-white/15" />
          <p
            className="font-mono text-[10px] font-semibold uppercase tracking-[0.3em]"
            style={{ color: isSpideyMode ? SPIDEY_RED : "#71717a" }}
          >
            {isSpideyMode ? "SPIDER-HUD // VITALS" : "Quick Snapshot"}
          </p>
          {isSpideyMode && <SpiderSenseZap className="scale-75" />}
          <span className="h-px w-8 bg-white/15" />
        </motion.div>

        {/* Stat Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 md:gap-4"
        >
          {stats.map(({ icon: Icon, label, value, spideyValue, color, isLive }, index) => {
            const cardColor = isSpideyMode
              ? index % 2 === 0
                ? SPIDEY_RED
                : SPIDEY_BLUE
              : color;

            return (
              <motion.div
                key={label}
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ duration: 0.25 }}
                className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 backdrop-blur-sm md:p-5 ${
                  index === stats.length - 1 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                {/* Subtle colored glow on hover */}
                <div
                  className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background: `radial-gradient(ellipse at 50% 0%, ${cardColor}1f 0%, transparent 70%)`,
                  }}
                />

                {/* Top row: Icon + HUD Index */}
                <div className="mb-3 flex items-start justify-between">
                  <div
                    className="flex h-8 w-8 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${cardColor}1c` }}
                  >
                    <Icon className="h-4 w-4" style={{ color: cardColor }} />
                  </div>

                  <span className="font-mono text-[9.5px] text-zinc-600 transition-colors group-hover:text-zinc-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Label */}
                <p className="mb-1 font-mono text-[9px] uppercase tracking-[0.25em] text-zinc-500">
                  {label}
                </p>

                {/* Value */}
                <p className="flex items-center gap-2 text-[13px] font-medium leading-snug text-zinc-200 sm:text-[14px]">
                  {isLive && (
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span
                        className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
                        style={{ backgroundColor: isSpideyMode ? SPIDEY_RED : "#34d399" }}
                      />
                      <span
                        className="relative inline-flex h-2 w-2 rounded-full"
                        style={{ backgroundColor: isSpideyMode ? SPIDEY_RED : "#34d399" }}
                      />
                    </span>
                  )}
                  <span>{isSpideyMode ? spideyValue : value}</span>
                </p>

                {/* Bottom accent line */}
                <div
                  className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full transition-all duration-500 group-hover:w-full"
                  style={{ backgroundColor: cardColor }}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
