/** Rounded skill chip (About section). */
export function SkillChips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md border border-line bg-raised px-3 py-1.5 text-sm text-cream-soft"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Small mono tech tag (experience + projects). */
export function TechTags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded border border-line px-2.5 py-1 font-mono text-xs text-muted"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
