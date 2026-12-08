/** Compact skill chips without subjective ratings. */
export function SkillList({ items }: { items: { name: string }[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item.name}
          className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm leading-5 text-muted transition-colors hover:border-accent/50 hover:text-accent"
        >
          {item.name}
        </li>
      ))}
    </ul>
  );
}
