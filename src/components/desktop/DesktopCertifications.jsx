import { ExternalLink, HeartPulse, RefreshCw, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../../data/certifications';
import { SectionHeading } from '../shared/SectionHeading';

const ICON_MAP = {
  lifecycle: RefreshCw,
  health: HeartPulse,
  compliance: ShieldCheck,
};

export function DesktopCertifications() {
  return (
    <section id="certifications" aria-label="Certifications and Regulatory Knowledge">
      <div className="bg-card border border-line rounded-md shadow-card p-6">
        <SectionHeading
          icon={ShieldCheck}
          title="Certifications & Regulatory Knowledge"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {CERTIFICATIONS.map((item) => {
            const Icon = ICON_MAP[item.iconKey] || ShieldCheck;
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between gap-3 p-4 rounded border border-line bg-subtle"
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded border border-brand-border bg-brand-light text-brand-ink shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-bold text-brand-ink tracking-tight leading-snug">
                      {item.standard}
                    </span>
                  </div>

                  <h3 className="text-xs font-semibold text-ink-primary leading-snug mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs text-ink-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {item.credentialUrl ? (
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-brand-ink hover:underline self-start pt-1"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
