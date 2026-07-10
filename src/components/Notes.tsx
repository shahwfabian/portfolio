import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { notes } from "@/data/content";

export function Notes() {
  return (
    <section id="notes" className="border-b border-line py-20">
      <Container>
        <Reveal>
          <SectionHeading index="03" title={notes.heading} />
        </Reveal>
        <Reveal>
          <p className="max-w-xl text-base leading-relaxed text-muted">
            {notes.intro}
          </p>
          <p className="mt-3 max-w-xl font-mono text-xs uppercase tracking-wide text-muted">
            {notes.note}
          </p>
        </Reveal>
        <div className="mt-8 divide-y divide-line">
          {notes.items.map((note, i) => (
            <Reveal
              key={note.title}
              delay={i * 60}
              className="py-4 first:pt-0"
            >
              <h3 className="font-serif text-lg text-ink">{note.title}</h3>
              <p className="mt-1 text-base leading-relaxed text-muted">
                {note.blurb}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
