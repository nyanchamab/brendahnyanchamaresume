import type { Metadata } from "next";
import Link from "next/link";
import { getAllProjects } from "@/lib/projects";
import { ProjectFilter } from "@/components/ProjectFilter";
import { ArrowIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "All projects",
  description: "Projects by Brendah Nyanchama.",
};

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8 sm:py-12 lg:px-10 lg:py-16">
      <Link
        href="/"
        className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted underline decoration-border underline-offset-4 hover:text-accent hover:decoration-accent"
      >
        <ArrowIcon className="h-4 w-4 rotate-[225deg]" />
        Back home
      </Link>

      <header className="mt-8">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-muted">Project archive</p>
        <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          All projects
        </h1>
      </header>

      <div className="mt-6 border-t border-border">
        <ProjectFilter projects={projects} />
      </div>
    </div>
  );
}
