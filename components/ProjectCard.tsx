import Link from "next/link";
import Image from "next/image";
import { assetUrl } from "@/data/site";
import type { Project } from "@/lib/projects";
import { ArrowIcon } from "./icons";

/** A project card with clear context, technologies, and next steps. */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="rounded-2xl border border-border bg-surface p-5 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-md sm:p-6">
      {project.image && (
        <Link
          href={`/projects/${project.slug}`}
          className="group relative mb-5 block aspect-[16/9] overflow-hidden rounded-xl border border-border bg-bg"
        >
          <Image
            src={assetUrl(project.image)}
            alt={project.imageAlt ?? `${project.title} project preview`}
            fill
            sizes="(min-width: 1024px) 55vw, (min-width: 640px) 80vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>
      )}
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-base font-semibold text-foreground">
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors hover:text-accent"
          >
            {project.title}
          </Link>
        </h3>
        {project.date && (
          <time
            dateTime={project.date}
            className="rounded-full bg-bg px-3 py-1 font-mono text-xs text-faint"
          >
            {project.date.slice(0, 4)}
          </time>
        )}
      </div>
      <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">
        {project.description}
      </p>
      {project.tags.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-bg px-3 py-1 text-xs font-medium text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}
      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 border-t border-border pt-3">
        <li>
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex min-h-10 items-center gap-1 text-sm font-medium text-accent underline decoration-border underline-offset-4 hover:decoration-accent"
          >
            Project details <ArrowIcon className="h-3.5 w-3.5" />
          </Link>
        </li>
        {project.demo && (
          <li>
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo (opens in a new tab)`}
              className="inline-flex min-h-10 items-center gap-1 text-sm font-medium text-accent underline decoration-border underline-offset-4 hover:decoration-accent"
            >
              Live demo <ArrowIcon className="h-3.5 w-3.5" />
            </a>
          </li>
        )}
        {project.repo && (
          <li>
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source repository (opens in a new tab)`}
              className="inline-flex min-h-10 items-center gap-1 text-sm font-medium text-accent underline decoration-border underline-offset-4 hover:decoration-accent"
            >
              Source code <ArrowIcon className="h-3.5 w-3.5" />
            </a>
          </li>
        )}
      </ul>
    </article>
  );
}
