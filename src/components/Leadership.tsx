import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { leadership } from "@/data/content";

export function Leadership() {
  return (
    <section id="leadership" className="border-b border-line py-20">
      <Container>
        <Reveal>
          <SectionHeading index="05" title="Leadership" />
        </Reveal>

        <Reveal className="max-w-xl">
          <p className="text-base leading-relaxed text-muted">{leadership.intro}</p>
        </Reveal>

        <Reveal delay={40} className="mt-6">
          <h3 className="font-serif text-lg text-ink">{leadership.org}</h3>
          <p className="text-base text-muted">{leadership.role}</p>
          <ul className="mt-2 space-y-1.5">
            {leadership.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-2 text-base leading-relaxed text-muted">
                <span className="text-muted/60" aria-hidden="true">
                  –
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={80} className="mt-10">
          <p className="font-mono text-xs uppercase tracking-wide text-muted">
            Recognition
          </p>
          <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {leadership.recognition.map((item) => (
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
