import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education, experience } from "@/data/content";

export function Experience() {
  return (
    <section id="experience" className="border-b border-line py-20">
      <Container>
        <Reveal>
          <SectionHeading index="04" title="Experience" />
        </Reveal>

        <Reveal>
          <h3 className="font-serif text-lg text-ink">{education.org}</h3>
          <p className="text-base text-muted">{education.program}</p>
          <p className="mt-2 text-base text-muted">
            GPA {education.gpa} · Minors in {education.minors.join(" and ")}
          </p>
        </Reveal>

        <div className="mt-10 space-y-8">
          {experience.map((entry, i) => (
            <Reveal key={entry.org} delay={i * 60}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-serif text-lg text-ink">{entry.org}</h3>
                <span className="font-mono text-xs text-muted">{entry.period}</span>
              </div>
              <p className="text-base text-muted">{entry.role}</p>
              <ul className="mt-2 space-y-1.5">
                {entry.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2 text-base leading-relaxed text-muted">
                    <span className="text-muted/60" aria-hidden="true">
                      –
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
