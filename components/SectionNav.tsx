import Link from "next/link";
import type { NavItem } from "@/data/site";

interface SectionNavProps {
  items: NavItem[];
}

/** Lightweight navigation for the resume sections and full project list. */
export function SectionNav({ items }: SectionNavProps) {
  return (
    <nav
      aria-label="Resume sections"
      className="mt-8 min-w-0 max-w-full"
    >
      <ul className="flex w-full min-w-0 max-w-full gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-col lg:overflow-visible">
        {items.map((item) => (
          <li key={item.href}>
            {item.href.startsWith("#") ? (
              <a
                href={item.href}
                className="group inline-flex min-h-9 shrink-0 items-center gap-3 rounded-md px-3 text-xs font-semibold uppercase tracking-[0.12em] text-faint transition-colors hover:text-accent lg:px-0"
              >
                <span
                  aria-hidden="true"
                  className="h-px w-5 shrink-0 bg-border transition-all group-hover:w-9 group-hover:bg-accent"
                />
                {item.label}
              </a>
            ) : (
              <Link
                href={item.href}
                className="group inline-flex min-h-9 shrink-0 items-center gap-3 rounded-md px-3 text-xs font-semibold uppercase tracking-[0.12em] text-accent transition-colors lg:px-0"
              >
                <span
                  aria-hidden="true"
                  className="h-px w-5 shrink-0 bg-accent transition-all group-hover:w-9"
                />
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
