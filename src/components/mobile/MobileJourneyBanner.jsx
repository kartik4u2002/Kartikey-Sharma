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

export function MobileJourneyBanner() {
  const milestones = JOURNEY_BANNER.milestones;
  const [selectedId, setSelectedId] = useState('iziel-2026');

  const selectedMilestone =
    milestones.find((m) => m.id === selectedId) || milestones[milestones.length - 1];
  const SelectedIcon = ICON_MAP[selectedMilestone.id] || BookOpen;

  const count = milestones.length;
  const getScaledHeight = (pct) => Math.round(pct * 0.72);

  const linePoints = milestones
    .map((m, i) => {
      const x = ((i + 0.5) / count) * 800;
      const y = 100 - getScaledHeight(m.barHeightPercent) - 10;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div
      className="relative w-full bg-gradient-to-b from-card via-subtle to-brand-light/70 dark:from-[#161F2E] dark:via-[#192436] dark:to-[#1E2F45] border-b border-line px-3.5 pt-3.5 pb-14 select-none"
      role="region"
      aria-label={JOURNEY_BANNER.title}
    >
      <div className="mb-2.5">
        <h2 className="text-xs font-bold text-ink-primary tracking-tight leading-snug">
          {JOURNEY_BANNER.title}
        </h2>
        <p className="text-[11px] text-ink-secondary mt-0.5">
          Tap any milestone bar to view details
        </p>
      </div>

      {/* Compact progressive milestone chart */}
      <div className="relative w-full h-20">
        <svg
          viewBox="0 0 800 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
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
        </svg>

        <div className="relative z-10 grid grid-cols-8 gap-1.5 h-full items-end">
          {milestones.map((m) => {
            const scaledHeight = getScaledHeight(m.barHeightPercent);
            const isSelected = m.id === selectedMilestone.id;

            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedId(m.id)}
                aria-label={`${m.date}: ${m.label}`}
                aria-pressed={isSelected}
                className="relative h-full flex flex-col justify-end items-center focus:outline-none group"
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-1/2 -translate-x-1/2 rounded-full border-2 border-card transition-transform ${
                    m.isTurningPoint
                      ? 'w-2.5 h-2.5 bg-warning-icon'
                      : 'w-2 h-2 bg-brand-ink'
                  } ${isSelected ? 'scale-125 ring-2 ring-focus/30' : ''}`}
                  style={{
                    bottom: `calc(${scaledHeight}% + 5px)`,
                  }}
                />
                <span
                  className={`w-full rounded-t block transition-all ${
                    isSelected ? 'ring-2 ring-brand-ink ring-offset-1 ring-offset-card' : 'opacity-90'
                  }`}
                  style={{
                    height: `${scaledHeight}%`,
                    backgroundColor: m.barColor,
                  }}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Short year labels below bars */}
      <div className="grid grid-cols-8 gap-1.5 mt-1.5 text-center">
        {milestones.map((m) => {
          const isSelected = m.id === selectedMilestone.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedId(m.id)}
              className={`text-[10px] leading-none py-0.5 rounded focus:outline-none ${
                isSelected
                  ? 'font-bold text-brand-ink'
                  : 'font-medium text-ink-secondary'
              }`}
            >
              {m.shortDate}
            </button>
          );
        })}
      </div>

      {/* Selected milestone detail chip, cleared cleanly above the avatar overlap */}
      <div className="mt-2.5 flex items-center gap-2 rounded border border-brand-border bg-card/95 px-2.5 py-2 shadow-xs">
        <span
          className={`inline-flex items-center justify-center w-6 h-6 rounded-full shrink-0 border ${
            selectedMilestone.isTurningPoint
              ? 'bg-warning-bg border-warning-border text-warning-icon'
              : 'bg-brand-light border-brand-border text-brand-ink'
          }`}
        >
          <SelectedIcon className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold text-brand-ink leading-tight">
            {selectedMilestone.date}
          </p>
          <p className="text-xs font-medium text-ink-primary leading-snug break-words">
            {selectedMilestone.label}
          </p>
        </div>
      </div>
    </div>
  );
}
