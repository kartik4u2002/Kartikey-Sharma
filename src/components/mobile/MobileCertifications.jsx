import { ExternalLink, HeartPulse, RefreshCw, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../../data/certifications';
import { SectionHeading } from '../shared/SectionHeading';

const ICON_MAP = {
  lifecycle: RefreshCw,
  health: HeartPulse,
  compliance: ShieldCheck,
};

export function MobileCertifications() {
  return (
    <section id="certifications" aria-label="Certifications and Regulatory Knowledge">
      <div className="bg-card border border-line rounded-md shadow-card p-4">
        <SectionHeading
          icon={ShieldCheck}
          title="Certifications & Regulatory Knowledge"
        />

        <div className="space-y-3">
          {CERTIFICATIONS.map((item) => {
            const Icon = ICON_MAP[item.iconKey] || ShieldCheck;
            return (
              <article
                key={item.id}
                className="p-3.5 rounded border border-line bg-subtle"
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded border border-brand-border bg-brand-light text-brand-ink shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-bold text-brand-ink tracking-tight leading-snug">
                    {item.standard}
                  </span>
                </div>

                <h3 className="text-xs font-semibold text-ink-primary leading-snug mb-1.5">
                  {item.title}
                </h3>

                <p className="text-xs text-ink-secondary leading-relaxed">
                  {item.description}
                </p>

                {item.credentialUrl ? (
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-brand-ink hover:underline mt-2.5"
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
