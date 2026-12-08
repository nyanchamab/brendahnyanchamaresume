interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

/** A portfolio section with a consistent heading and clear anchor target. */
export function Section({ id, title, children }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-24 border-b border-border py-9 sm:py-11"
    >
      <div className="mb-6 flex items-center gap-3">
        <span
          className="h-6 w-1 rounded-full bg-accent"
          aria-hidden="true"
        />
        <h2
          id={headingId}
          className="text-lg font-semibold tracking-tight text-foreground sm:text-xl"
        >
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}
