import { Github, Linkedin, Mail, MapPin, MessageSquare } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { ContactForm } from '../shared/ContactForm';
import { SectionHeading } from '../shared/SectionHeading';

export function MobileContact() {
  const githubSocial = PROFILE.socials.find((s) => s.id === 'github');
  const linkedinSocial = PROFILE.socials.find((s) => s.id === 'linkedin');

  return (
    <section id="contact" aria-label="Contact">
      <div className="bg-card border border-line rounded-md shadow-card p-4 space-y-4">
        <div>
          <SectionHeading icon={MessageSquare} title="Let's Connect." />
          <p className="text-xs text-ink-secondary leading-relaxed">
            Have an opportunity, interesting project, or collaboration in mind?
            I&apos;d love to hear from you.
          </p>
        </div>

        <ContactForm compact />

        <div className="pt-3 border-t border-line space-y-2.5 text-xs">
          <a
            href={`mailto:${PROFILE.email}`}
            className="flex items-center gap-2 text-ink-primary hover:text-brand-ink py-1"
          >
            <Mail className="w-4 h-4 text-brand-ink shrink-0" aria-hidden="true" />
            <span className="truncate">{PROFILE.email}</span>
          </a>

          {linkedinSocial ? (
            <a
              href={linkedinSocial.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-ink-primary hover:text-brand-ink py-1"
            >
              <Linkedin className="w-4 h-4 text-brand-ink shrink-0" aria-hidden="true" />
              <span>LinkedIn Profile</span>
            </a>
          ) : null}

          {githubSocial ? (
            <a
              href={githubSocial.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-ink-primary hover:text-brand-ink py-1"
            >
              <Github className="w-4 h-4 text-brand-ink shrink-0" aria-hidden="true" />
              <span>GitHub (@kartik4u2002)</span>
            </a>
          ) : null}

          <div className="flex items-center gap-2 text-ink-secondary py-1">
            <MapPin className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
            <span>{PROFILE.location}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
