import { NAV_ITEMS, PROFILE } from '../../data/profile';
import { ResumeButton } from '../shared/ResumeButton';
import { ThemeToggle } from '../shared/ThemeToggle';

export function DesktopNavbar({ activeSection, isTablet = false }) {
  return (
    <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-sm border-b border-line">
      <div
        className={`max-w-[1160px] mx-auto h-16 flex items-center justify-between ${
          isTablet ? 'px-3 gap-1.5' : 'px-4 lg:px-6 gap-2 lg:gap-4'
        }`}
      >
        <a
          href="#home"
          className="flex items-center gap-2 shrink-0 focus:outline-none focus:ring-2 focus:ring-focus/30 rounded"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-brand text-white text-sm font-bold tracking-tight">
            {PROFILE.initials}
          </span>
          {!isTablet ? (
            <span className="text-sm lg:text-[15px] font-semibold text-ink-primary whitespace-nowrap">
              {PROFILE.name}
            </span>
          ) : null}
        </a>

        <nav
          aria-label="Primary navigation"
          className={`flex items-center ${isTablet ? 'gap-0' : 'gap-0.5 lg:gap-1.5'}`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 font-medium rounded whitespace-nowrap transition-colors focus:outline-none focus:ring-2 focus:ring-focus/30 ${
                  isTablet ? 'px-1.5 text-xs' : 'px-2 lg:px-3 text-xs lg:text-sm'
                } ${
                  isActive
                    ? 'text-brand-ink bg-brand-light'
                    : 'text-ink-secondary hover:text-ink-primary hover:bg-subtle'
                }`}
              >
                {item.label}
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="absolute left-1.5 right-1.5 lg:left-2.5 lg:right-2.5 -bottom-[13px] h-0.5 bg-brand-ink rounded-full"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle />
          <ResumeButton
            variant="nav"
            label="Resume"
            className={isTablet ? '!px-2.5 !py-1.5 !text-xs' : ''}
          />
        </div>
      </div>
    </header>
  );
}
