import Image from "next/image";
import Link from "next/link";
import { profile, projects } from "@/data/projects";
import { credentials } from "@/data/credentials";
import { skillGroups } from "@/data/skills";
import ProjectCarousel from "@/components/ProjectCarousel";

const certifications = credentials.filter((c) => c.category === "Certifications");

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center bg-background">
      <main className="flex w-full max-w-3xl flex-col gap-16 px-6 py-16 sm:px-10">
        <header className="flex flex-col items-center gap-5 text-center">
          <div className="relative h-48 w-48 shrink-0 overflow-hidden rounded-full border border-card-border">
            <Image
              src="/profile.jpg"
              alt={profile.name}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="flex flex-col items-center gap-3">
            <h1 className="font-[family-name:var(--font-heading)] text-5xl font-medium tracking-tight text-foreground">
              {profile.name}
            </h1>
            <p className="font-[family-name:var(--font-heading)] text-xl italic text-accent">
              {profile.tagline}
            </p>
            <p className="max-w-xl leading-relaxed text-ink-muted">
              {profile.bio}
            </p>
            <p className="text-sm font-medium text-foreground">
              Licensed Professional Teacher · Certified Lean Six Sigma Black Belt
              &amp; AI Belt
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {certifications.map((credential) =>
              credential.badgeImage ? (
                <Link
                  key={credential.title}
                  href="/credentials"
                  title={credential.title}
                  className="relative h-14 w-14 shrink-0 transition-transform hover:scale-105"
                >
                  <Image
                    src={credential.badgeImage}
                    alt={credential.title}
                    fill
                    className="object-contain"
                  />
                </Link>
              ) : null
            )}
          </div>

          <div className="flex gap-5 text-sm font-medium text-foreground">
            <a
              href={`mailto:${profile.email}`}
              className="underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
            >
              Email
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
            >
              GitHub
            </a>
          </div>
        </header>

        <section className="flex flex-col gap-6">
          <div className="flex items-baseline justify-between">
            <h2 className="font-[family-name:var(--font-heading)] text-2xl font-medium text-foreground">
              Featured Projects
            </h2>
            <Link
              href="/projects"
              className="text-sm font-medium text-ink-muted underline underline-offset-4 transition-colors hover:text-accent"
            >
              View all
            </Link>
          </div>
          <ProjectCarousel projects={projects} />
        </section>

        <section className="flex flex-col gap-6">
          <h2 className="font-[family-name:var(--font-heading)] text-2xl font-medium text-foreground">
            Skills
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <div
                key={group.category}
                className="flex flex-col gap-3 rounded-lg border border-card-border bg-card p-6 shadow-sm"
              >
                <h3 className="font-[family-name:var(--font-heading)] text-base font-medium text-foreground">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-card-border px-3 py-1 text-xs font-medium text-ink-muted"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
