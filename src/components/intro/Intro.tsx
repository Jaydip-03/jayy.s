"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

import {
  beginIntroExit,
  INTRO_EXIT_DELAY_S,
  INTRO_EXIT_DURATION_S,
} from "@/lib/intro";

const greetings = ["Hello", "नमस्ते", "नमस्कार", "こんにちは", "Jaydip Desale"];

const TAGLINE = "Thanks for being here.";
const GREETING_INTERVAL_MS = 340;
const SHUTTER_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

type IntroProps = {
  onFinished: () => void;
};

/** Cubic-eased progress curve with a brief beat at 99% before completion. */
function easeProgress(t: number): number {
  if (t >= 1) return 100;
  const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  return Math.min(99, Math.floor(eased * 100));
}

function getBootStage(progress: number): string {
  if (progress < 28) return "sys // init";
  if (progress < 62) return "sys // jvm_core";
  if (progress < 95) return "sys // ui_layer";
  return "sys // ready";
}

export default function Intro({ onFinished }: IntroProps) {
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const exitStartedRef = useRef(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerPosRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });
  const prefersReducedMotion = useReducedMotion();

  // Normalized pointer coordinates (-0.5 .. 0.5) for smooth spotlight & parallax
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24, mass: 0.6 });

  const glowX = useTransform(smoothX, [-0.5, 0.5], [-110, 110]);
  const glowY = useTransform(smoothY, [-0.5, 0.5], [-85, 85]);
  const stackX = useTransform(smoothX, [-0.5, 0.5], [-9, 9]);
  const stackY = useTransform(smoothY, [-0.5, 0.5], [-7, 7]);
  const ringX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const ringY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      pointerPosRef.current = { x: e.clientX, y: e.clientY, active: true };
      if (prefersReducedMotion) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      pointerX.set(nx);
      pointerY.set(ny);
    },
    [pointerX, pointerY, prefersReducedMotion]
  );

  const handlePointerLeave = useCallback(() => {
    pointerPosRef.current.active = false;
  }, []);

  const triggerExit = useCallback(() => {
    if (exitStartedRef.current) return;
    exitStartedRef.current = true;
    setProgress(100);
    setIsExiting(true);
    beginIntroExit();
  }, []);

  // Interactive 60fps kinetic dot-constellation canvas
  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    const spacing = 34;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const pointer = pointerPosRef.current;
      const radius = 155;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width % spacing) / 2;
      const offsetY = (height % spacing) / 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const baseX = offsetX + c * spacing;
          const baseY = offsetY + r * spacing;

          // Subtle ambient wave
          const wave = Math.sin(time * 0.0014 + c * 0.35 + r * 0.25) * 0.5 + 0.5;
          let dotAlpha = 0.05 + wave * 0.04;
          let dotSize = 1;
          let drawX = baseX;
          let drawY = baseY;
          let isLit = false;

          if (pointer.active) {
            const dx = baseX - pointer.x;
            const dy = baseY - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < radius && dist > 0.001) {
              const force = 1 - dist / radius;
              const push = force * 7;
              drawX += (dx / dist) * push;
              drawY += (dy / dist) * push;
              dotAlpha = 0.14 + force * 0.55;
              dotSize = 1 + force * 1.35;
              isLit = force > 0.35;
            }
          }

          ctx.beginPath();
          ctx.arc(drawX, drawY, dotSize, 0, Math.PI * 2);
          ctx.fillStyle = isLit
            ? `rgba(251, 191, 36, ${dotAlpha.toFixed(3)})`
            : `rgba(255, 255, 255, ${dotAlpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [prefersReducedMotion]);

  // Keyboard shortcut to skip (Space, Escape, Enter)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === " " || e.key === "Escape" || e.key === "Enter") {
        e.preventDefault();
        triggerExit();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [triggerExit]);

  // Organic numeric counter 00% -> 100%
  useEffect(() => {
    const startTime = performance.now();
    const duration = INTRO_EXIT_DELAY_S * 1000;

    let animId: number;
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      setProgress(easeProgress(t));
      if (t < 1) {
        animId = requestAnimationFrame(tick);
      }
    };
    animId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(animId);
  }, []);

  // Auto exit timer
  useEffect(() => {
    const exitTimer = window.setTimeout(() => {
      triggerExit();
    }, INTRO_EXIT_DELAY_S * 1000);

    return () => window.clearTimeout(exitTimer);
  }, [triggerExit]);

  // Greeting text interval cycler
  useEffect(() => {
    const interval = window.setInterval(() => {
      setIndex((current) => {
        if (current === greetings.length - 1) {
          window.clearInterval(interval);
          return current;
        }
        return current + 1;
      });
    }, GREETING_INTERVAL_MS);

    return () => window.clearInterval(interval);
  }, []);

  const handleShutterComplete = () => {
    if (isExiting) {
      onFinished();
    }
  };

  const isFinalName = index === greetings.length - 1;
  const exitDuration = prefersReducedMotion ? 0.25 : INTRO_EXIT_DURATION_S;
  const bootStage = getBootStage(progress);

  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-label="Welcome intro screen. Click or press space to enter immediately."
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden select-none cursor-pointer"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={triggerExit}
    >
      {/* ── Split-Curtain Architectural Shutters (Top & Bottom Halves) ── */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-[#070709] border-b border-amber-400/20"
        initial={{ y: 0 }}
        animate={
          isExiting
            ? prefersReducedMotion
              ? { opacity: 0 }
              : { y: "-100%" }
            : { y: 0, opacity: 1 }
        }
        transition={{ duration: exitDuration, ease: SHUTTER_EASE }}
        onAnimationComplete={handleShutterComplete}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[#070709] border-t border-amber-400/20"
        initial={{ y: 0 }}
        animate={
          isExiting
            ? prefersReducedMotion
              ? { opacity: 0 }
              : { y: "100%" }
            : { y: 0, opacity: 1 }
        }
        transition={{ duration: exitDuration, ease: SHUTTER_EASE }}
      />

      {/* ── Center-Seam Amber Laser Flash on Exit ── */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 inset-x-0 z-20 h-[1.5px] -translate-y-1/2 origin-center"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(251,191,36,0.95) 35%, #fef08a 50%, rgba(251,191,36,0.95) 65%, transparent 100%)",
            boxShadow: "0 0 22px rgba(251, 191, 36, 0.85)",
          }}
          initial={{ scaleX: 0, opacity: 0 }}
          animate={
            isExiting
              ? { scaleX: [0, 1, 1], opacity: [0, 1, 0] }
              : { scaleX: 0, opacity: 0 }
          }
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        />
      )}

      {/* ── Kinetic Dot-Field Canvas + Cursor-Reactive Corona ── */}
      <motion.div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
        animate={isExiting ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

        {/* Cursor-tracked amber & slate ambient glow */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full blur-[140px] opacity-40"
          style={{
            x: glowX,
            y: glowY,
            background:
              "radial-gradient(circle, rgba(251, 191, 36, 0.24) 0%, rgba(139, 155, 180, 0.12) 45%, transparent 75%)",
          }}
        />
      </motion.div>

      {/* ── Precision Concentric Orbital Rings Behind Monogram ── */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          style={{ x: ringX, y: ringY }}
          animate={
            isExiting
              ? { opacity: 0, scale: 1.35 }
              : { opacity: 1, scale: 1 }
          }
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.svg
            viewBox="0 0 420 420"
            className="h-[310px] w-[310px] sm:h-[420px] sm:w-[420px] opacity-40"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 0.4, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Outer dashed telemetry ring */}
            <motion.circle
              cx="210"
              cy="210"
              r="192"
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="0.75"
              strokeDasharray="3 9"
              animate={{ rotate: 360 }}
              transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: "210px 210px" }}
            />
            {/* Middle amber arc ring */}
            <motion.circle
              cx="210"
              cy="210"
              r="156"
              fill="none"
              stroke="rgba(251,191,36,0.22)"
              strokeWidth="1"
              strokeDasharray="72 180 28 180"
              strokeLinecap="round"
              animate={{ rotate: -360 }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
              style={{ transformOrigin: "210px 210px" }}
            />
            {/* Inner subtle hairline */}
            <circle
              cx="210"
              cy="210"
              r="118"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="0.75"
            />
          </motion.svg>
        </motion.div>
      )}

      {/* ── Editorial HUD Corner Crop Marks & Micro-Telemetry ── */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 sm:inset-7 z-10"
        initial={{ opacity: 0 }}
        animate={isExiting ? { opacity: 0, scale: 1.03 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Top-left bracket + live boot stage */}
        <div className="absolute top-0 left-0 flex items-center gap-2.5">
          <span className="h-3.5 w-3.5 border-t border-l border-amber-400/50" />
          <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">
            <span
              className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                progress >= 95
                  ? "bg-emerald-400 shadow-[0_0_8px_#34d399]"
                  : "bg-amber-400 shadow-[0_0_8px_#fbbf24]"
              }`}
            />
            {bootStage}
          </span>
        </div>

        {/* Top-right bracket + coordinates */}
        <div className="absolute top-0 right-0 flex items-center gap-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
            18.52° n · pune
          </span>
          <span className="h-3.5 w-3.5 border-t border-r border-white/20" />
        </div>

        {/* Bottom-left & bottom-right brackets */}
        <span className="absolute bottom-0 left-0 h-3.5 w-3.5 border-b border-l border-white/20" />
        <span className="absolute bottom-0 right-0 h-3.5 w-3.5 border-b border-r border-amber-400/50" />
      </motion.div>

      {/* ── Main Intro Center Stack (Subtle Magnetic Parallax) ── */}
      <motion.div
        className="relative z-10 flex flex-col items-center px-6 text-center"
        style={prefersReducedMotion ? undefined : { x: stackX, y: stackY }}
        animate={
          isExiting
            ? { opacity: 0, scale: 0.94, filter: "blur(8px)" }
            : { opacity: 1, scale: 1, filter: "blur(0px)" }
        }
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Warm Golden Hairline */}
        <motion.div
          aria-hidden="true"
          className="mb-5 h-[1.5px] w-14 rounded-full"
          style={{
            background: "linear-gradient(90deg, #f59e0b, #fbbf24, #fef08a)",
            boxShadow: "0 0 14px rgba(251, 191, 36, 0.5)",
          }}
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 0.95, scaleX: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Monogram — Warm Ivory & Amber */}
        <motion.p
          className="font-mono text-[clamp(34px,5.5vw,62px)] font-medium tracking-[-0.04em] text-white"
          initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-zinc-600 font-normal">&lt;</span>
          <span className="text-zinc-100 font-semibold tracking-tight">jayy</span>
          <span className="text-amber-400 font-normal">/</span>
          <span className="text-zinc-600 font-normal">&gt;</span>
        </motion.p>

        {/* Multilingual Greeting Cycler in Fraunces Serif */}
        <div className="mt-3.5 flex flex-col items-center sm:mt-4">
          <div className="relative min-h-[60px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={greetings[index]}
                className="flex items-center gap-2.5"
                initial={{ opacity: 0, y: 10, filter: "blur(2px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(2px)" }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                {!isFinalName ? (
                  <>
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
                    <p className="font-serif italic text-2xl sm:text-3xl text-zinc-100 tracking-wide">
                      {greetings[index]}
                    </p>
                  </>
                ) : (
                  <div className="flex flex-col items-center">
                    <p className="font-serif text-2xl sm:text-3xl font-normal text-white tracking-tight">
                      Jaydip Desale
                    </p>
                    <span className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.24em] text-amber-400 font-semibold">
                      Java Full Stack Developer · Pune
                    </span>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Tagline — Warm Champagne to Zinc Shimmer */}
          <p className="mt-2.5 flex text-[13px] tracking-[0.04em] sm:text-sm font-sans">
            {TAGLINE.split("").map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, color: "#fef08a" }}
                animate={{ opacity: 1, color: "rgb(161 161 170)" }}
                transition={{
                  delay: 0.55 + i * 0.014,
                  duration: 0.3,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </p>
        </div>
      </motion.div>

      {/* ── Bottom Controls: Live Precision Counter & Skip Prompt ── */}
      <motion.div
        className="absolute bottom-7 inset-x-0 z-10 px-8 sm:px-12 flex items-center justify-between text-zinc-500 pointer-events-auto"
        animate={isExiting ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.25 }}
      >
        {/* Skip Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.75 }}
          transition={{ delay: 0.4, duration: 0.4 }}
          className="flex items-center gap-1.5 text-[11px] font-mono tracking-wider hover:text-zinc-300 transition-colors"
        >
          <span>click anywhere or space to skip</span>
          <span className="text-[12px] opacity-75">↵</span>
        </motion.div>

        {/* Live Monospace Counter (00% -> 100%) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.95 }}
          transition={{ delay: 0.25, duration: 0.4 }}
          className="font-mono text-xs font-semibold tabular-nums text-amber-400/90"
        >
          {String(progress).padStart(2, "0")}%
        </motion.div>
      </motion.div>

      {/* ── Bottom Hairline Progress Bar (Amber / Gold) ── */}
      <motion.div
        className="absolute bottom-0 inset-x-0 z-10 h-[2px] bg-white/[0.06] overflow-hidden pointer-events-none"
        animate={isExiting ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.25 }}
      >
        <motion.div
          className="h-full bg-gradient-to-r from-amber-600 via-amber-400 to-yellow-200 shadow-[0_0_12px_rgba(251,191,36,0.6)]"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{
            duration: isExiting ? 0.15 : INTRO_EXIT_DELAY_S,
            ease: [0.65, 0, 0.35, 1],
          }}
        />
      </motion.div>
    </motion.div>
  );
}
