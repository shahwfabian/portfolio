import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { contact, personal } from "@/data/content";

export function Contact() {
  return (
    <section id="contact" className="py-20">
      <Container>
        <Reveal>
          <SectionHeading index="07" title={contact.heading} />
        </Reveal>
        <Reveal className="max-w-xl">
          <p className="text-base leading-relaxed text-muted">{contact.blurb}</p>
        </Reveal>
        <Reveal delay={80} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button href={`mailto:${personal.email}`} variant="primary">
            {personal.email}
          </Button>
          <Button href={personal.linkedin.url} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </Button>
          <Button href={personal.github.url} target="_blank" rel="noopener noreferrer">
            GitHub
          </Button>
          {personal.researchgate.url && (
            <Button href={personal.researchgate.url} target="_blank" rel="noopener noreferrer">
              ResearchGate
            </Button>
          )}
          <Button href={personal.resumeUrl} download>
            Download Resume
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
