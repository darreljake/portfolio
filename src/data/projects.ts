export type Project = {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  repo?: string;
};

export const profile = {
  name: "Your Name",
  tagline: "Building things, one project at a time.",
  bio: "I'm a developer who likes shipping small, useful projects. Here's a collection of what I've built.",
  email: "you@example.com",
  github: "https://github.com/yourusername",
};

export const projects: Project[] = [
  {
    title: "Project One",
    description: "A short description of what this project does and why you built it.",
    tags: ["React", "TypeScript"],
    link: "https://example.com",
    repo: "https://github.com/yourusername/project-one",
  },
  {
    title: "Project Two",
    description: "Another short description. Replace with your real projects.",
    tags: ["Python", "API"],
    repo: "https://github.com/yourusername/project-two",
  },
  {
    title: "Project Three",
    description: "A third example project entry — add or remove as needed.",
    tags: ["Next.js", "Tailwind"],
    link: "https://example.com",
  },
];
