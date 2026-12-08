import { site } from "@/data/site";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

/** GitHub / LinkedIn / email icon links. */
export function SocialLinks({
  className = "",
  includeEmail = true,
}: {
  className?: string;
  includeEmail?: boolean;
}) {
  return (
    <ul className={`flex items-center gap-5 ${className}`}>
      <li>
        <a
          href={site.social.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub (opens in a new tab)"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-muted transition-colors hover:text-accent"
        >
          <GitHubIcon />
          <span className="sr-only">GitHub</span>
        </a>
      </li>
      <li>
        <a
          href={site.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn (opens in a new tab)"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-muted transition-colors hover:text-accent"
        >
          <LinkedInIcon />
          <span className="sr-only">LinkedIn</span>
        </a>
      </li>
      {includeEmail && (
        <li>
          <a
            href={`mailto:${site.social.email}`}
            aria-label="Email Brendah"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-muted transition-colors hover:text-accent"
          >
            <MailIcon />
            <span className="sr-only">Email</span>
          </a>
        </li>
      )}
    </ul>
  );
}
