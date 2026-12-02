"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";

import { Project } from "@/types/project";
import { useTheme } from "@/context/ThemeContext";

import ProjectImage from "./ProjectImage";

type ProjectSupportingListProps = { projects: Project[] };

const categoryDot = {
  Frontend: "bg-emerald-500",
  Backend: "bg-amber-500",
  "Full Stack": "bg-cyan-600",
  IoT: "bg-indigo-500",
} as const;

export default function ProjectSupportingList({ projects }: ProjectSupportingListProps) {
  const { isSpideyMode } = useTheme();

  return (
    <div className="grid gap-5 md:grid-cols-3">
      {projects.map((project, index) => {
        const itemNumber = String(index + 2).padStart(2, "0");
        const techTags = project.technologies.slice(0, 3);
        const isLive = project.status?.toLowerCase() === "live";

        return (
          <motion.article
            key={project.slug}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/85 shadow-[0_6px_20px_rgba(24,24,27,0.03)] backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_18px_36px_rgba(24,24,27,0.08)] ${
              isSpideyMode ? "hover:border-[#e23636]/35" : "hover:border-zinc-400/60"
            }`}
          >
            {/* Tactile top-edge hover accent line */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 ${
                isSpideyMode ? "bg-spidey-red" : "bg-amber-500"
              }`}
            />

            <div>
              {/* Full-Bleed Top Image */}
              <Link
                href={`/work/${project.slug}`}
                aria-label={`View ${project.title} case study`}
                className="relative block overflow-hidden border-b border-zinc-200/70 bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950"
              >
                <ProjectImage
                  project={project}
                  aspect="aspect-[16/10]"
                  className="rounded-none transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />

                {/* Dark Glass Status Pill */}
                {project.status && (
                  <span className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-zinc-950/75 px-2.5 py-0.5 font-mono text-[8.5px] font-semibold uppercase tracking-wider text-white shadow-sm backdrop-blur-md">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isLive ? "bg-emerald-400" : "bg-amber-400"
                      }`}
                    />
                    {project.status}
                  </span>
                )}
              </Link>

              {/* Card Body */}
              <div className="p-4 pb-0">
                {/* Index + Category Row */}
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-xs font-semibold tracking-[0.14em] text-zinc-400 transition-colors duration-300 ${
                      isSpideyMode ? "group-hover:text-spidey-red" : "group-hover:text-amber-700"
                    }`}
                  >
                    {itemNumber}
                  </span>

                  <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
                    <span className={`h-1.5 w-1.5 rounded-full ${categoryDot[project.category]}`} />
                    <span>{project.category}</span>
                  </div>
                </div>

                {/* Title (aligned height across all 3 cards) */}
                <h3 className="mt-2.5 min-h-[2.75rem] font-display text-[19px] font-normal leading-[1.2] tracking-[-0.025em] text-zinc-950">
                  <Link
                    href={`/work/${project.slug}`}
                    className={`transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 ${
                      isSpideyMode ? "group-hover:text-spidey-blue" : "group-hover:text-zinc-600"
                    }`}
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-600 line-clamp-2">
                  {project.shortDescription}
                </p>

                {/* Scannable Tech Pills */}
                {techTags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {techTags.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] text-zinc-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Footer Actions */}
            <div className="mx-4 mt-4 flex items-center justify-between border-t border-zinc-100 py-3">
              <div className="flex items-center gap-2">
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} repository`}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 transition-all hover:-translate-y-0.5 hover:border-zinc-950 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950"
                  >
                    <FaGithub className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                    {project.year ? `Research · ${project.year}` : "Research"}
                  </span>
                )}
              </div>

              <Link
                href={`/work/${project.slug}`}
                aria-label={`Read ${project.title} case study`}
                className={`inline-flex items-center gap-1 rounded-full border border-zinc-200 px-3 py-1 text-[11px] font-medium text-zinc-700 transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-950 ${
                  isSpideyMode
                    ? "group-hover:border-spidey-red group-hover:bg-spidey-red group-hover:text-white"
                    : "group-hover:border-zinc-950 group-hover:bg-zinc-950 group-hover:text-white"
                }`}
              >
                <span>Case study</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
