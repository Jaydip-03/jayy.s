"use client";

import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

import HeroAside from "./HeroAside";
import HeroAsideReveal from "./HeroAsideReveal";
import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";
import HeroMoodboard from "./HeroMoodboard";
import ScrollIndicator from "./ScrollIndicator";

import { useTheme } from "@/context/ThemeContext";
import SplashCursor from "@/components/effects/HeroAura";

export default function Hero() {
  const { isSpideyMode } = useTheme();

  return (
    <Section
      id="hero-main"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-black py-0"
    >
      {/* Normal Mode — ambient depth + fluid aura */}
      {!isSpideyMode && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div
              className="absolute right-[-8%] top-[18%] h-[520px] w-[520px] rounded-full blur-[150px] opacity-30"
              style={{
                background:
                  "radial-gradient(circle, rgba(251, 191, 36, 0.2) 0%, rgba(139, 155, 180, 0.14) 50%, transparent 75%)",
              }}
            />
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255, 255, 255, 0.85) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            />
          </div>
          <SplashCursor
            RAINBOW_MODE={false}
            COLOR="#8b9bb4"
            DYE_RESOLUTION={900}
            SPLAT_FORCE={3500}
            SPLAT_RADIUS={0.16}
          />
        </>
      )}

      {/* Spidey Mode — comic grid */}
      {isSpideyMode && <HeroBackground isSpideyMode={isSpideyMode} />}

      <Container className="relative z-10 flex flex-1 items-center py-8 sm:py-10">
        <div className="grid w-full items-center gap-6 md:grid-cols-[minmax(0,1.08fr)_minmax(0,0.82fr)] md:gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.75fr)] lg:gap-8 xl:gap-12">
          <HeroContent isSpideyMode={isSpideyMode} />

          {isSpideyMode ? (
            <HeroAsideReveal>
              <HeroAside />
            </HeroAsideReveal>
          ) : (
            <HeroMoodboard />
          )}
        </div>
      </Container>

      <ScrollIndicator />
    </Section>
  );
}
