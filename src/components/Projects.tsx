import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/content";

export function Projects() {
  return (
    <section id="work" className="border-b border-line py-20">
      <Container maxWidth="max-w-4xl">
        <Reveal>
          <SectionHeading index="02" title="Work" />
        </Reveal>
        <div className="divide-y divide-line">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 60} className="py-10 first:pt-0 last:pb-0">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
