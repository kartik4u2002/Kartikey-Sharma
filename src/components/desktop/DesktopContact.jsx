import { Github, Linkedin, Mail, MapPin, MessageSquare } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { ContactForm } from '../shared/ContactForm';
import { SectionHeading } from '../shared/SectionHeading';

export function DesktopContact() {
  const githubSocial = PROFILE.socials.find((s) => s.id === 'github');
  const linkedinSocial = PROFILE.socials.find((s) => s.id === 'linkedin');

  return (
    <section id="contact" aria-label="Contact">
      <div className="bg-card border border-line rounded-md shadow-card p-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 min-w-0 flex flex-col justify-between gap-6">
            <div>
              <SectionHeading icon={MessageSquare} title="Let's Connect." />
              <p className="text-sm text-ink-secondary leading-relaxed">
                Have an opportunity, interesting project, or collaboration in mind?
                I&apos;d love to hear from you.
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-line text-sm">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-2.5 text-ink-primary hover:text-brand-ink transition-colors"
              >
                <Mail className="w-4 h-4 text-brand-ink shrink-0" aria-hidden="true" />
                <span className="truncate">{PROFILE.email}</span>
              </a>

              {linkedinSocial ? (
                <a
                  href={linkedinSocial.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-ink-primary hover:text-brand-ink transition-colors"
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
                  className="flex items-center gap-2.5 text-ink-primary hover:text-brand-ink transition-colors"
                >
                  <Github className="w-4 h-4 text-brand-ink shrink-0" aria-hidden="true" />
                  <span>GitHub (@kartik4u2002)</span>
                </a>
              ) : null}

              <div className="flex items-center gap-2.5 text-ink-secondary">
                <MapPin className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 min-w-0">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
