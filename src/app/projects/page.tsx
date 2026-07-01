import { projects } from "@/data/projects";
import ProjectGrid from "@/components/ProjectGrid";

export default function ProjectsPage() {
  return (
    <div className="flex flex-col flex-1 items-center bg-background">
      <main className="flex w-full max-w-3xl flex-col gap-8 px-6 py-16 sm:px-10">
        <h1 className="font-[family-name:var(--font-heading)] text-3xl font-medium text-foreground">
          Projects
        </h1>
        <ProjectGrid projects={projects} />
      </main>
    </div>
  );
}
