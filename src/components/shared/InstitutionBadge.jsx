export function InstitutionBadge({ code, color = '#0A66C2', size = 'md' }) {
  const sizeClass =
    size === 'sm' ? 'w-9 h-9 text-[11px]' : 'w-11 h-11 text-xs';

  return (
    <div
      aria-hidden="true"
      className={`inline-flex items-center justify-center rounded border border-line bg-[#F8FAFC] dark:bg-slate-100 font-bold tracking-tight shrink-0 ${sizeClass}`}
      style={{ color }}
    >
      {code}
    </div>
  );
}
