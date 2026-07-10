import type { Project } from "@/data/content";
import { ProjectVisual } from "@/components/ProjectVisual";

function Field({ label, text }: { label: string; text: string }) {
  return (
    <div className="mt-4">
      <p className="font-mono text-xs uppercase tracking-wide text-muted">{label}</p>
      <p className="mt-1 text-base leading-relaxed text-muted">{text}</p>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article>
      <p className="font-mono text-xs uppercase tracking-wide text-muted">
        {project.type}
      </p>
      <h3 className="mt-2 font-serif text-xl text-ink sm:text-2xl">
        {project.name}
      </h3>

      {project.visual && <ProjectVisual visual={project.visual} />}

      <Field label="Question" text={project.question} />
      <Field label="Problem" text={project.problem} />
      <Field label="What survived" text={project.survived} />

      <p className="mt-4 text-base italic leading-relaxed text-ink/80">
        {project.changed}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <p className="font-mono text-xs text-muted">{project.stack.join(" / ")}</p>
        {project.links?.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-ink underline decoration-line underline-offset-4 transition-colors hover:decoration-muted"
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          className="text-xs text-signal underline decoration-signal/40 underline-offset-4 transition-colors hover:decoration-signal"
        >
          Contact for a walkthrough
        </a>
      </div>
    </article>
  );
}
