"use client";

import { useEffect } from "react";
import Image from "next/image";
import type { Project } from "@/data/projects";

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 py-10"
      onClick={onClose}
    >
      <div
        className="max-h-full w-full max-w-2xl overflow-y-auto rounded-lg border border-card-border bg-card"
        onClick={(e) => e.stopPropagation()}
      >
        {project.image && (
          <div className="relative h-64 w-full bg-background">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-contain"
            />
          </div>
        )}
        <div className="flex flex-col gap-4 p-8">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-[family-name:var(--font-heading)] text-2xl font-medium text-foreground">
              {project.title}
            </h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="shrink-0 text-ink-muted transition-colors hover:text-foreground"
            >
              ✕
            </button>
          </div>
          {project.aiAssisted && (
            <span className="self-start rounded-full border border-card-border px-2 py-1 text-[10px] font-medium uppercase tracking-wide text-ink-muted">
              Built with AI assistance
            </span>
          )}
          <p className="leading-relaxed text-ink-muted">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="mt-2 flex gap-5 text-sm font-medium">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-accent decoration-2 underline-offset-4 text-foreground transition-colors hover:text-accent"
              >
                Live
              </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-accent decoration-2 underline-offset-4 text-foreground transition-colors hover:text-accent"
              >
                Source
              </a>
            )}
          </div>

          {project.securityHighlights && project.securityHighlights.length > 0 && (
            <div className="mt-2 flex flex-col gap-3 border-t border-card-border pt-6">
              <h4 className="font-[family-name:var(--font-heading)] text-lg font-medium text-foreground">
                Security &amp; Access Control
              </h4>
              <ul className="flex flex-col gap-2">
                {project.securityHighlights.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 text-sm leading-relaxed text-ink-muted"
                  >
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.gallery && project.gallery.length > 0 && (
            <div className="mt-4 flex flex-col gap-6 border-t border-card-border pt-6">
              {project.gallery.map((item) => (
                <div key={item.src} className="flex flex-col gap-2">
                  <div className="relative h-72 w-full overflow-hidden rounded-md border border-card-border bg-background">
                    <Image
                      src={item.src}
                      alt={item.caption}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {item.caption}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
