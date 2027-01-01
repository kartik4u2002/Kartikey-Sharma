export function SectionHeading({ icon: Icon, title, rightSlot = null, as = 'h2' }) {
  const HeadingTag = as;

  return (
    <div className="flex items-center justify-between gap-3 mb-4">
      <div className="flex items-center gap-2 min-w-0">
        {Icon ? (
          <span className="inline-flex items-center justify-center w-7 h-7 rounded bg-brand-light text-brand-ink border border-brand-border shrink-0">
            <Icon className="w-4 h-4" aria-hidden="true" />
          </span>
        ) : null}
        <HeadingTag className="text-base sm:text-lg font-semibold text-ink-primary tracking-tight leading-snug">
          {title}
        </HeadingTag>
      </div>
      {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
    </div>
  );
}
