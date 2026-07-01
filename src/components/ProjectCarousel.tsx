"use client";

import { useRef, useState } from "react";
import type { Project } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

export default function ProjectCarousel({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<Project | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (direction: 1 | -1) => {
    trackRef.current?.scrollBy({
      left: direction * 320,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative">
      <div
        ref={trackRef}
        className="flex gap-6 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((project) => (
          <div key={project.title} className="w-72 shrink-0">
            <ProjectCard project={project} onClick={() => setSelected(project)} />
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => scrollBy(-1)}
        aria-label="Scroll left"
        className="absolute -left-4 top-1/2 hidden -translate-y-1/2 rounded-full border border-card-border bg-card p-2 text-foreground shadow-sm hover:text-accent sm:flex"
      >
        ←
      </button>
      <button
        type="button"
        onClick={() => scrollBy(1)}
        aria-label="Scroll right"
        className="absolute -right-4 top-1/2 hidden -translate-y-1/2 rounded-full border border-card-border bg-card p-2 text-foreground shadow-sm hover:text-accent sm:flex"
      >
        →
      </button>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
