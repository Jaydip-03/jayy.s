import Hero from "@/sections/hero/Hero";
import Projects from "@/sections/projects/Projects";
import Experience from "@/sections/experience/Experience";
import Recognition from "@/sections/recognition/Recognition";
import Skills from "@/sections/skills/Skills";
import CrossedMarqueeDivider from "@/components/ui/CrossedMarqueeDivider";
import PaperHorizonDivider from "@/components/ui/PaperHorizonDivider";
import TimelineSeamDivider from "@/components/ui/TimelineSeamDivider";
import { siteConfig } from "@/lib/site";

export const metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
};

export default function Home() {
  return (
    <>
      <Hero />
      <CrossedMarqueeDivider
        variant="dark-to-paper"
        sticker="01 // SELECTED WORK"
        note="built from scratch — check these out"
      />
      <Projects />
      <TimelineSeamDivider />
      <Experience />
      <PaperHorizonDivider />
      <Skills />
      <Recognition />
    </>
  );
}
