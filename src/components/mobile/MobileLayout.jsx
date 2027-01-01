import { NAV_ITEMS, PROFILE } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';
import { MobileNavbar } from './MobileNavbar';
import { MobileProfile } from './MobileProfile';
import { MobileProjects } from './MobileProjects';
import { MobileSkills } from './MobileSkills';
import { MobileExperience } from './MobileExperience';
import { MobileEducation } from './MobileEducation';
import { MobileCertifications } from './MobileCertifications';
// import { MobileContact } from './MobileContact';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function MobileLayout() {
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <div className="min-h-screen bg-canvas flex flex-col w-full overflow-x-hidden">
      <MobileNavbar activeSection={activeSection} />

      <main className="flex-1 w-full px-3 py-4 space-y-4">
        <MobileProfile />
        <MobileProjects />
        <MobileSkills />
        <MobileExperience />
        <MobileEducation />
        <MobileCertifications />
        {/* <MobileContact /> */}
      </main>

      <footer className="border-t border-line bg-card px-4 py-4 text-center text-[11px] text-ink-secondary">
        © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
      </footer>
    </div>
  );
}
