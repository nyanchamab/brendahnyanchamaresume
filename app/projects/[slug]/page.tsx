import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { assetUrl } from "@/data/site";
import { getProjectBySlug, getProjectSlugs } from "@/lib/projects";
import { ArrowIcon } from "@/components/icons";

export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await getProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      type: "article",
      title: project.title,
      description: project.description,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <article className="mx-auto max-w-4xl px-5 py-8 sm:px-8 sm:py-12 lg:px-10 lg:py-16">
      <Link
        href="/projects"
        className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted underline decoration-border underline-offset-4 hover:text-accent hover:decoration-accent"
      >
        <ArrowIcon className="h-4 w-4 rotate-[225deg]" />
        All projects
      </Link>

      <header className="mt-8 border-b border-border pb-8">
        <h1 className="font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          {project.description}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {project.date && (
            <time className="font-mono text-xs text-faint" dateTime={project.date}>
              {new Date(project.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
              })}
            </time>
          )}
          {project.tags.length > 0 && (
            <p className="text-sm text-muted">
              <span className="font-medium text-foreground">
                Technologies: {" "}
              </span>
              {project.tags.join(" · ")}
            </p>
          )}
        </div>
        {(project.repo || project.demo) && (
          <div className="mt-5 flex flex-wrap gap-4">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent underline decoration-border underline-offset-4 hover:decoration-accent"
              >
                Live demo <ArrowIcon className="h-3.5 w-3.5" />
              </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent underline decoration-border underline-offset-4 hover:decoration-accent"
              >
                Repository <ArrowIcon className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        )}
      </header>

      {project.image && (
        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-surface">
          <Image
            src={assetUrl(project.image)}
            alt={project.imageAlt ?? `${project.title} project preview`}
            fill
            sizes="(max-width: 768px) 100vw, 896px"
            loading="eager"
            className="object-cover"
          />
        </div>
      )}

      <div
        className="prose prose-sm mt-10 max-w-none sm:prose-base"
        dangerouslySetInnerHTML={{ __html: project.html }}
      />
    </article>
  );
}
