import { useState, useEffect } from 'react';

const MOBILE_MAX_WIDTH = 767;
const TABLET_MAX_WIDTH = 1023;

function getViewportMode(width) {
  if (width <= MOBILE_MAX_WIDTH) {
    return 'mobile';
  }
  if (width <= TABLET_MAX_WIDTH) {
    return 'tablet';
  }
  return 'desktop';
}

export function useBreakpoint() {
  const [mode, setMode] = useState(() => {
    if (typeof window === 'undefined') {
      return 'desktop';
    }
    return getViewportMode(window.innerWidth);
  });

  useEffect(() => {
    const mobileQuery = window.matchMedia(`(max-width: ${MOBILE_MAX_WIDTH}px)`);
    const tabletQuery = window.matchMedia(
      `(min-width: ${MOBILE_MAX_WIDTH + 1}px) and (max-width: ${TABLET_MAX_WIDTH}px)`
    );

    const updateMode = () => {
      setMode(getViewportMode(window.innerWidth));
    };

    updateMode();
    mobileQuery.addEventListener('change', updateMode);
    tabletQuery.addEventListener('change', updateMode);
    window.addEventListener('resize', updateMode);

    return () => {
      mobileQuery.removeEventListener('change', updateMode);
      tabletQuery.removeEventListener('change', updateMode);
      window.removeEventListener('resize', updateMode);
    };
  }, []);

  return {
    mode,
    isMobile: mode === 'mobile',
    isTablet: mode === 'tablet',
    isDesktop: mode === 'desktop',
  };
}
