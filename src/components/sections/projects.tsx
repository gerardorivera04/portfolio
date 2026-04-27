import { BorderBeam } from "@/components/ui/border-beam";

type Project = {
  name: string;
  description: string;
  stack: string[];
  status: string;
};

const projects: Project[] = [
  {
    name: "StreetSense",
    description:
      "A mobile app designed to combat road deterioration by gamifying how we report road obstructions.",
    stack: ["TypeScript", "JavaScript", "Python", "CSS/HTML", "Gemini API"],
    status: "Coming Soon",
  },
  {
    name: "Research-RAG",
    description:
      "AI-powered research assistant that lets you upload your own PDFs and ask questions across your entire library. Every answer is grounded in your documents with inline citations — no guessing, no hallucinations.",
    stack: ["React", "Node.js", "MongoDB Atlas", "Gemini API"],
    status: "Coming Soon",
  },
  {
    name: "Portfolio",
    description:
      "This site. Built end-to-end with Claude Code: Next.js 16, Tailwind v4, Magic UI components, and shipped to Vercel.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Magic UI"],
    status: "Live",
  },
];

export function Projects() {
  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          Projects
        </h2>
        <p className="mb-12 text-zinc-400">A few things I've built.</p>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 p-6 transition hover:border-zinc-700">
      <div className="flex h-full flex-col">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-semibold text-white">{project.name}</h3>
          <span
            className={
              project.status === "Live"
                ? "shrink-0 rounded-full border border-blue-500/40 bg-blue-500/10 px-2.5 py-0.5 text-xs font-medium text-blue-300"
                : "shrink-0 rounded-full border border-zinc-700 bg-zinc-900 px-2.5 py-0.5 text-xs font-medium text-zinc-400"
            }
          >
            {project.status}
          </span>
        </div>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
          {project.description}
        </p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-xs text-zinc-400"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
      <BorderBeam
        size={250}
        duration={10}
        colorFrom="#60a5fa"
        colorTo="#3b82f6"
        className="opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
    </article>
  );
}
