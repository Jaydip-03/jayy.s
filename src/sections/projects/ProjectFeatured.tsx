"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";

import { Project } from "@/types/project";
import { useTheme } from "@/context/ThemeContext";

import ProjectImage from "./ProjectImage";
import ProjectTech from "./ProjectTech";

type ProjectFeaturedProps = { project: Project };

export default function ProjectFeatured({ project }: ProjectFeaturedProps) {
  const { isSpideyMode } = useTheme();
  const highlights = project.highlights?.slice(0, 3) ?? [];

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="group relative grid gap-8 lg:grid-cols-[minmax(0,1.16fr)_minmax(20rem,0.84fr)] lg:items-center lg:gap-12 xl:gap-16"
    >
      <div className="relative">
        {/* Handwritten sketchbook annotation */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-7 left-2 hidden items-center gap-1.5 sm:flex ${
            isSpideyMode ? "text-[#e23636]" : "text-amber-700"
          }`}
        >
          <span className="font-handwritten text-base -rotate-2 leading-none">
            {isSpideyMode ? "top-secret file" : "flagship build"}
          </span>
          <svg width="20" height="18" viewBox="0 0 20 18" fill="none" className="translate-y-1">
            <path
              d="M2 2 C 9 3, 13 7, 14 15"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M10 12 L 14 16 L 17 11"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <Link
          href={`/work/${project.slug}`}
          aria-label={`View ${project.title} case study`}
          className={`relative block overflow-hidden rounded-2xl border bg-zinc-100 shadow-[0_20px_50px_rgba(24,24,27,0.09)] transition-all duration-500 group-hover:shadow-[0_28px_68px_rgba(24,24,27,0.14)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 ${
            isSpideyMode
              ? "border-zinc-950/10 group-hover:border-[#e23636]/40"
              : "border-zinc-950/10 group-hover:border-zinc-950/20"
          }`}
        >
          <ProjectImage
            project={project}
            priority
            aspect="aspect-[16/10]"
            className="transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />

          {/* Subtle hover inspect cue */}
          <span className="pointer-events-none absolute bottom-3 right-3 inline-flex translate-y-1 items-center gap-1 rounded-full bg-zinc-950/85 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            Inspect case study
            <ArrowUpRight className="h-3 w-3" />
          </span>
        </Link>
      </div>

      <div className="py-1">
        <div className="flex flex-wrap items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-500">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: isSpideyMode ? "#e23636" : "#0891b2" }}
          />
          <span>01 / Featured case study</span>
          {project.status && (
            <span className="ml-auto rounded-full border border-emerald-200/80 bg-emerald-50 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-emerald-700">
              {project.status}
            </span>
          )}
        </div>

        <h3 className="mt-3 font-display text-3xl font-normal leading-[1.04] tracking-[-0.04em] text-zinc-950 sm:text-4xl">
          <Link href={`/work/${project.slug}`} className="transition-colors hover:text-zinc-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950">
            {project.title}
          </Link>
        </h3>

        <p className="mt-4 text-sm leading-7 text-zinc-600 sm:text-[15px]">{project.shortDescription}</p>

        {highlights.length > 0 && (
          <ul className="mt-6 space-y-2.5 border-l border-zinc-200 pl-4 text-sm text-zinc-600">
            {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
        )}

        <ProjectTech technologies={project.technologies} max={4} className="mt-6" />

        <div className="mt-7 flex items-center gap-5 border-t border-zinc-200 pt-5 text-sm">
          <Link href={`/work/${project.slug}`} className="group/link inline-flex items-center gap-1.5 font-semibold text-zinc-950 transition-colors hover:text-zinc-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950">
            Read case study
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </Link>

          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-zinc-500 transition-colors hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950">
              <FaGithub className="h-4 w-4" />
              Repository
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
