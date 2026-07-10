import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { about } from "@/data/content";

export function About() {
  return (
    <section id="about" className="border-b border-line py-20">
      <Container>
        <Reveal>
          <SectionHeading index="01" title={about.heading} />
        </Reveal>
        <div className="grid gap-10 sm:grid-cols-[1.4fr_1fr]">
          <Reveal className="space-y-5">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </Reveal>
          <Reveal delay={100}>
            <dl className="space-y-4">
              {about.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-mono text-xs uppercase tracking-wide text-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
