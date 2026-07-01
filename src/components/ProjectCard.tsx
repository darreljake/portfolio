import Image from "next/image";
import type { Project } from "@/data/projects";

export default function ProjectCard({
  project,
  onClick,
}: {
  project: Project;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full flex-col overflow-hidden rounded-lg border border-card-border bg-card text-left shadow-sm transition-shadow hover:shadow-md"
    >
      {project.image && (
        <div className="relative h-44 w-full bg-background">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-contain"
          />
        </div>
      )}
      <div className="flex flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-[family-name:var(--font-heading)] text-lg font-medium text-foreground">
            {project.title}
          </h3>
          {project.aiAssisted && (
            <span className="shrink-0 rounded-full border border-card-border px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-ink-muted">
              Built with AI
            </span>
          )}
        </div>
        <p className="line-clamp-3 text-sm leading-relaxed text-ink-muted">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
}
