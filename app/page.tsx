import Link from "next/link";
import {
  site,
  nav,
  skills,
  certifications,
  experience,
  education,
} from "@/data/site";
import { getFeaturedProjects, getAllProjects } from "@/lib/projects";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { SectionNav } from "@/components/SectionNav";
import { ProjectCard } from "@/components/ProjectCard";
import { CertCard } from "@/components/CertCard";
import { SkillList } from "@/components/SkillList";
import { ArrowIcon, GitHubIcon, LinkedInIcon } from "@/components/icons";

export default async function Home() {
  const featured = await getFeaturedProjects();
  const all = await getAllProjects();
  const projects = (featured.length > 0 ? featured : all).slice(
    0,
    2
  );

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(18rem,0.8fr)_minmax(0,1.2fr)] lg:gap-16 xl:gap-24">
          <aside className="min-w-0 pt-10 sm:pt-14 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:overflow-y-auto lg:py-16">
            <Hero />
            <SectionNav items={nav} />
          </aside>

          <div className="min-w-0 pb-16 lg:py-16">
          <Section id="about" title="Professional Summary">
            <p className="max-w-3xl text-base leading-7 text-muted">
              {site.bio}
            </p>
          </Section>

          <Section id="experience" title="Professional Experience">
            <ol className="space-y-3">
              {experience.map((entry) => {
                const dates = [entry.start, entry.end].filter(Boolean).join(" – ");
                return (
                  <li
                    key={`${entry.org}-${entry.role}`}
                    className="grid gap-3 rounded-2xl border border-border bg-surface p-5 sm:p-6 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-8"
                  >
                    <p className="h-fit w-fit rounded-full bg-bg px-3 py-1 font-mono text-xs leading-5 text-faint md:mt-0.5">
                      {dates || "Dates not listed"}
                    </p>
                    <div>
                      <h3 className="text-base font-semibold text-foreground">
                        {entry.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-accent">
                        {entry.org}
                        {entry.location && (
                          <span className="font-normal text-faint">
                            {" · "}
                            {entry.location}
                          </span>
                        )}
                      </p>
                      <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-faint">
                        {entry.bullets.slice(0, 2).map((bullet) => (
                          <li
                            key={bullet}
                            className="pl-1 text-sm leading-6 text-muted"
                          >
                            {bullet}
                          </li>
                        ))}
                      </ul>
                      {entry.bullets.length > 2 && (
                        <details className="mt-2">
                          <summary className="min-h-10 w-fit cursor-pointer py-2 text-sm font-medium text-accent underline decoration-border underline-offset-4 marker:text-accent hover:decoration-accent">
                            See more...
                          </summary>
                          <ul className="list-disc space-y-2 pl-5 marker:text-faint">
                            {entry.bullets.slice(2).map((bullet) => (
                              <li
                                key={bullet}
                                className="pl-1 text-sm leading-6 text-muted"
                              >
                                {bullet}
                              </li>
                            ))}
                          </ul>
                        </details>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </Section>

          <Section id="projects" title="Projects">
            <div className="space-y-3">
              {projects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
            <a
              href={`${site.social.github}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View all projects on GitHub (opens in a new tab)"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 text-sm font-semibold text-accent transition-colors hover:border-accent/50 hover:bg-surface"
            >
              <GitHubIcon className="h-4 w-4" />
              More projects on GitHub
              <ArrowIcon className="h-3.5 w-3.5" />
            </a>
          </Section>

          <Section id="skills" title="Skills">
            <dl className="space-y-3">
              {skills.map((group) => (
                <div
                  key={group.heading}
                  className="grid gap-3 rounded-2xl border border-border bg-surface p-4 sm:grid-cols-[12rem_minmax(0,1fr)] sm:items-start sm:gap-6 sm:p-5"
                >
                  <dt className="text-sm font-semibold text-foreground">
                    {group.heading}
                  </dt>
                  <dd>
                    <SkillList items={group.items} />
                  </dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="education" title="Education">
            <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-6">
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  {education.degree}
                </h3>
                <p className="mt-1 text-sm text-muted">
                  {education.institution}
                  {education.note ? ` · ${education.note}` : ""}
                </p>
              </div>
              <p className="shrink-0 font-mono text-xs text-faint">
                {education.start} – {education.end}
              </p>
            </div>
          </Section>

          <Section id="certifications" title="Certifications">
            <ul className="grid gap-3 sm:grid-cols-2">
              {certifications.map((cert) => (
                <li key={cert.name}>
                  <CertCard cert={cert} />
                </li>
              ))}
            </ul>
          </Section>

          <Section id="contact" title="Contact">
            <div className="rounded-2xl border border-border bg-surface p-5 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-6">
              <div>
                <p className="max-w-2xl text-sm leading-6 text-muted">
                  {site.availability.label}. I&apos;m happy to discuss
                  opportunities across cloud technologies, AI, application
                  development, and IT operations.
                </p>
                <a
                  href={`mailto:${site.social.email}`}
                  className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-5 text-sm font-semibold text-accent-contrast transition-colors hover:bg-accent-strong"
                >
                  Email me
                </a>
              </div>
              <div className="mt-4 flex items-center gap-3 sm:mt-0">
                <a
                  href={`tel:${site.phone.replaceAll(" ", "")}`}
                  className="inline-flex min-h-11 items-center text-sm font-medium text-muted transition-colors hover:text-accent"
                >
                  {site.phone}
                </a>
                <a
                  href={site.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted underline decoration-border underline-offset-4 hover:text-accent hover:decoration-accent"
                >
                  <GitHubIcon className="h-4 w-4" /> GitHub
                </a>
                <a
                  href={site.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted underline decoration-border underline-offset-4 hover:text-accent hover:decoration-accent"
                >
                  <LinkedInIcon className="h-4 w-4" /> LinkedIn
                </a>
              </div>
            </div>
          </Section>

            <footer className="flex flex-col gap-2 border-t border-border pt-6 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
              <p>{site.name}</p>
              <p>{site.headline} · {site.location}</p>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
}
