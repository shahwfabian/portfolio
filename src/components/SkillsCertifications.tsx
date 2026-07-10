import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications, skills } from "@/data/content";

export function SkillsCertifications() {
  return (
    <section id="skills" className="border-b border-line py-20">
      <Container>
        <Reveal>
          <SectionHeading index="06" title={skills.heading} />
        </Reveal>

        <Reveal>
          <dl className="space-y-4">
            {skills.groups.map((group) => (
              <div key={group.label} className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                <dt className="w-40 shrink-0 font-mono text-xs uppercase tracking-wide text-muted">
                  {group.label}
                </dt>
                <dd className="text-base leading-relaxed text-muted">
                  {group.items.join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={60} className="mt-10">
          <p className="font-mono text-xs uppercase tracking-wide text-muted">
            {certifications.heading}
          </p>
          <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {certifications.items.map((item) => (
              <li key={item} className="text-base leading-relaxed text-muted">
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
