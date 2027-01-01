export function SkillBadge({ label, size = 'md' }) {
  const sizeClass =
    size === 'sm'
      ? 'px-2 py-0.5 text-[11px]'
      : 'px-2.5 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center rounded border border-line bg-subtle font-medium text-ink-primary ${sizeClass}`}
    >
      {label}
    </span>
  );
}
