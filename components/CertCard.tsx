import type { Certification } from "@/data/site";

/** Certification row with a compact issuer badge and optional completion year. */
export function CertCard({ cert }: { cert: Certification }) {
  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-5">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/10 font-mono text-xs font-bold text-accent"
        >
          {cert.issuer}
        </span>
        <h3 className="text-sm font-semibold leading-snug text-foreground">
          {cert.name}
        </h3>
      </div>
      {cert.year !== undefined && (
        <p className="shrink-0 pl-[3.25rem] text-sm text-muted sm:pl-0">
          {cert.year}
        </p>
      )}
    </article>
  );
}
