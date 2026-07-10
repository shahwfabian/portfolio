import { Container } from "@/components/ui/Container";
import { personal } from "@/data/content";

export function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <Container className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-xs text-muted">
          {personal.name} · {personal.location}
        </p>
        <div className="flex gap-4 font-mono text-xs text-muted">
          <a href={personal.github.url} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
            GitHub
          </a>
          <a href={personal.linkedin.url} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
            LinkedIn
          </a>
          {personal.researchgate.url && (
            <a href={personal.researchgate.url} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
              ResearchGate
            </a>
          )}
        </div>
      </Container>
    </footer>
  );
}
