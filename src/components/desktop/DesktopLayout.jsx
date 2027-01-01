import { NAV_ITEMS, PROFILE } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';
import { DesktopNavbar } from './DesktopNavbar';
import { DesktopProfile } from './DesktopProfile';
import { DesktopProjects } from './DesktopProjects';
import { DesktopSkills } from './DesktopSkills';
import { DesktopExperience } from './DesktopExperience';
import { DesktopEducation } from './DesktopEducation';
import { DesktopCertifications } from './DesktopCertifications';
// import { DesktopContact } from './DesktopContact';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function DesktopLayout({ isTablet = false }) {
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <div className="min-h-screen bg-canvas flex flex-col">
      <DesktopNavbar activeSection={activeSection} isTablet={isTablet} />

      <main className="flex-1 w-full max-w-[1160px] mx-auto px-4 lg:px-6 py-6 space-y-6">
        <DesktopProfile isTablet={isTablet} />

        <DesktopProjects />

        <div
          className={
            isTablet
              ? 'space-y-6'
              : 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-start'
          }
        >
          <div className={isTablet ? 'space-y-6' : 'lg:col-span-5 space-y-6'}>
            <DesktopSkills />
            <DesktopEducation />
          </div>

          <div className={isTablet ? 'space-y-6' : 'lg:col-span-7 space-y-6'}>
            <DesktopExperience />
            <DesktopCertifications />
          </div>
        </div>

        {/* <DesktopContact /> */}
      </main>

      <footer className="border-t border-line bg-card py-5 mt-4">
        <div className="max-w-[1160px] mx-auto px-4 lg:px-6 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-secondary">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}.
          </span>
          <span>{PROFILE.location}</span>
        </div>
      </footer>
    </div>
  );
}
