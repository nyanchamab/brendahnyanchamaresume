import { experience, site } from "@/data/site";
import { SocialLinks } from "./SocialLinks";

/** Resume heading with clear identity, focus, and direct contact details. */
export function Hero() {
  const currentRole = experience[0];

  return (
    <header className="w-full min-w-0 max-w-xl">
      <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground">
        {site.name}
      </h1>
      <h2 className="mt-2 text-lg font-semibold text-muted sm:text-xl">
        {site.headline}
      </h2>
      <p className="mt-4 max-w-lg text-base leading-7 text-muted">
        {site.intro}
      </p>
      <p className="mt-4 flex items-center gap-2 text-sm font-medium text-muted">
        <span
          className="h-2 w-2 rounded-full bg-accent"
          aria-hidden="true"
        />
        {currentRole.end === "Present" ? "Currently" : "Most recently"}{" "}
        {currentRole.role} at {currentRole.org}
      </p>
      {site.availability.available && (
        <p className="mt-1 text-sm text-faint">{site.availability.label}</p>
      )}
      <a
        href={`mailto:${site.social.email}`}
        className="mt-4 inline-flex min-h-11 items-center justify-center rounded-md border border-accent px-4 text-sm font-medium text-accent transition-colors hover:bg-accent/10"
      >
        Get in touch
      </a>
      <a
        href={`tel:${site.phone.replaceAll(" ", "")}`}
        className="ml-3 text-sm text-muted transition-colors hover:text-accent"
      >
        {site.phone}
      </a>
      <SocialLinks className="mt-3 gap-2" includeEmail={false} />
    </header>
  );
}
