export function SampleBadge({ className: e = `` }) {
  return (
    <span
      className={`eyebrow inline-flex items-center gap-1.5 text-signal ${e}`}
      title="This is a sample entry. Replace or delete it in src/content/journal."
    >
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-signal" />
      Sample entry
    </span>
  );
}
