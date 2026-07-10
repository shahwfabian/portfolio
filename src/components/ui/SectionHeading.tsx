export function SectionHeading({
  index,
  title,
}: {
  index: string;
  title: string;
}) {
  return (
    <div className="mb-10 flex items-baseline gap-4">
      <span className="font-mono text-sm text-muted">{index}</span>
      <h2 className="font-serif text-2xl tracking-tight text-ink sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}
