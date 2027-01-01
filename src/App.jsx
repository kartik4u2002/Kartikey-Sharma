import { DesktopLayout } from './components/desktop/DesktopLayout';
import { MobileLayout } from './components/mobile/MobileLayout';
import { useBreakpoint } from './hooks/useBreakpoint';

export default function App() {
  const { isMobile, isTablet } = useBreakpoint();

  if (isMobile) {
    return <MobileLayout />;
  }

  return <DesktopLayout isTablet={isTablet} />;
}
