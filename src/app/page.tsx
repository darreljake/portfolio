import { profile, projects } from "@/data/projects";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-3xl flex-col gap-16 px-6 py-24 sm:px-10">
        <header className="flex flex-col gap-4">
          <h1 className="text-4xl font-bold tracking-tight text-black dark:text-zinc-50">
            {profile.name}
          </h1>
          <p className="text-lg text-zinc-700 dark:text-zinc-300">
            {profile.tagline}
          </p>
          <p className="max-w-xl text-zinc-600 dark:text-zinc-400">
            {profile.bio}
          </p>
          <div className="flex gap-4 text-sm font-medium text-zinc-900 dark:text-zinc-100">
            <a href={`mailto:${profile.email}`} className="underline underline-offset-4 hover:text-zinc-500">
              Email
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-zinc-500">
              GitHub
            </a>
          </div>
        </header>

        <section className="flex flex-col gap-6">
          <h2 className="text-2xl font-semibold text-black dark:text-zinc-50">
            Projects
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {projects.map((project) => (
              <div
                key={project.title}
                className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
              >
                <h3 className="text-lg font-semibold text-black dark:text-zinc-50">
                  {project.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-2 flex gap-4 text-sm font-medium">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 text-zinc-900 hover:text-zinc-500 dark:text-zinc-100"
                    >
                      Live
                    </a>
                  )}
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 text-zinc-900 hover:text-zinc-500 dark:text-zinc-100"
                    >
                      Source
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
