import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { hero } from "@/data/content";

export function Hero() {
  return (
    <section id="top" className="border-b border-line py-24 sm:py-32">
      <Container>
        <p className="mb-6 font-mono text-xs uppercase tracking-widest text-muted">
          {hero.eyebrow}
        </p>
        <h1 className="max-w-2xl font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
          {hero.headline}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
          {hero.subtext}
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
          {hero.ctas.map((cta) => (
            <Button
              key={cta.href}
              href={cta.href}
              variant={cta.primary ? "primary" : "secondary"}
            >
              {cta.label}
            </Button>
          ))}
        </div>
      </Container>
    </section>
  );
}
