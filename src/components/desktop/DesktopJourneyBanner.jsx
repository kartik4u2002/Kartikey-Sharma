import { useState } from 'react';
import {
  Award,
  Baby,
  BookOpen,
  Briefcase,
  Building2,
  Compass,
  GraduationCap,
} from 'lucide-react';
import { JOURNEY_BANNER } from '../../data/journey';

const ICON_MAP = {
  'born-2002': Baby,
  'tenth-2018': BookOpen,
  'twelfth-2020': BookOpen,
  'jee-bca-2021': Compass,
  'bca-mca-2024': GraduationCap,
  'mca-2026': Award,
  'flying-stocks-2026': Briefcase,
  'iziel-2026': Building2,
};

export function DesktopJourneyBanner({ isTablet = false }) {
  const milestones = JOURNEY_BANNER.milestones;
  const [hoveredId, setHoveredId] = useState(null);

  const count = milestones.length;
  // Scale bar heights to max 56% of the chart area so icons, dots, and labels have ample headroom
  const getScaledHeight = (pct) => Math.round(pct * 0.6);

  const linePoints = milestones
    .map((m, i) => {
      const x = ((i + 0.5) / count) * 800;
      const y = 100 - getScaledHeight(m.barHeightPercent) - 6;
      return `${x},${y}`;
    })
    .join(' ');

  const lastMilestone = milestones[count - 1];
  const lastX = ((count - 0.5) / count) * 800;
  const lastY = 100 - getScaledHeight(lastMilestone.barHeightPercent) - 6;
  const arrowEndX = Math.min(796, lastX + 28);
  const arrowEndY = Math.max(4, lastY - 5);

  return (
    <div
      className="relative w-full h-[268px] lg:h-[284px] bg-gradient-to-br from-card via-subtle to-brand-light/70 dark:from-[#161F2E] dark:via-[#192436] dark:to-[#1E2F45] border-b border-line overflow-hidden select-none flex flex-col justify-between"
      role="region"
      aria-label={JOURNEY_BANNER.title}
    >
      {/* Minimalist subtle background grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40 dark:opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(96,165,250,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(96,165,250,0.08) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Top header positioned cleanly above the left avatar clearance */}
      <div className="relative z-10 px-6 pt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-sm lg:text-base font-bold text-ink-primary tracking-tight">
            {JOURNEY_BANNER.title}
          </h2>
          <p className="text-[11px] lg:text-xs text-ink-secondary mt-0.5">
            {JOURNEY_BANNER.subtitle}
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-card/90 px-2.5 py-0.5 text-[11px] font-medium text-brand-ink shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-ink" aria-hidden="true" />
          2002 – Present
        </span>
      </div>

      {/* Panoramic timeline shifted right of the bottom-left circular avatar */}
      <div
        className={`relative z-10 flex-1 pr-4 lg:pr-6 pb-3 flex flex-col justify-end ${
          isTablet ? 'pl-[156px]' : 'pl-[176px] lg:pl-[192px]'
        }`}
      >
        <div className="relative w-full h-[184px] lg:h-[196px]">
          {/* Thin upward-trending line connecting all milestones */}
          <svg
            viewBox="0 0 800 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
          >
            <polyline
              fill="none"
              stroke="rgb(var(--color-brand-ink))"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              points={linePoints}
            />
            <line
              x1={lastX}
              y1={lastY}
              x2={arrowEndX}
              y2={arrowEndY}
              stroke="rgb(var(--color-brand-ink))"
              strokeWidth="1.75"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* Bars, milestone nodes, icons, and concise labels */}
          <div className="relative z-10 grid grid-cols-8 gap-1.5 lg:gap-2.5 h-full items-end">
            {milestones.map((m) => {
              const Icon = ICON_MAP[m.id] || BookOpen;
              const isHovered = hoveredId === m.id;
              const scaledHeight = getScaledHeight(m.barHeightPercent);
              const displayLabel = isTablet ? m.mobileLabel : m.label;

              return (
                <div
                  key={m.id}
                  onMouseEnter={() => setHoveredId(m.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  title={`${m.date}: ${m.label}`}
                  className="relative h-full flex flex-col justify-end items-center group"
                >
                  {/* Icon + concise milestone text above the connecting node */}
                  <div className="w-full flex flex-col items-center text-center mb-[18px] transition-transform duration-150 group-hover:-translate-y-0.5">
                    <span
                      className={`inline-flex items-center justify-center w-5 h-5 rounded-full mb-1 border ${
                        m.isTurningPoint
                          ? 'bg-warning-bg border-warning-border text-warning-icon'
                          : 'bg-card border-brand-border text-brand-ink'
                      }`}
                    >
                      <Icon className="w-3 h-3" aria-hidden="true" />
                    </span>

                    <span
                      className={`text-[10px] lg:text-[10.5px] leading-[1.2] px-0.5 text-ink-primary ${
                        m.isTurningPoint ? 'font-semibold' : 'font-medium'
                      }`}
                    >
                      {displayLabel}
                    </span>
                  </div>

                  {/* Circular connecting node on the upward-trending line */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-1/2 -translate-x-1/2 rounded-full border-2 border-card shadow-xs transition-transform ${
                      m.isTurningPoint
                        ? 'w-3 h-3 bg-warning-icon ring-2 ring-warning-border/60'
                        : 'w-2.5 h-2.5 bg-brand-ink'
                    } ${isHovered ? 'scale-125' : ''}`}
                    style={{
                      bottom: `calc(${scaledHeight}% + 5px)`,
                    }}
                  />

                  {/* Progressive milestone bar */}
                  <div
                    className="w-full rounded-t flex items-end justify-center pb-1.5 px-1 transition-opacity duration-150 group-hover:opacity-95"
                    style={{
                      height: `${scaledHeight}%`,
                      backgroundColor: m.barColor,
                    }}
                  >
                    <span
                      className="text-[9px] lg:text-[9.5px] font-semibold leading-tight text-center tracking-tight"
                      style={{ color: m.textColor }}
                    >
                      {isTablet ? m.shortDate : m.date}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
