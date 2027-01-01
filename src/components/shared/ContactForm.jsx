import { useState } from 'react';
import { AlertCircle, CheckCircle2, Info, Loader2, Mail, Send } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import {
  isContactBackendConfigured,
  submitContactMessage,
} from '../../services/contactService';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '', // Honeypot field for spam protection
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!values.email.trim() || !EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please enter a subject (at least 3 characters).';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  }
  return errors;
}

export function ContactForm({ compact = false }) {
  const [values, setValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const backendConfigured = isContactBackendConfigured();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Silent honeypot check
    if (values.website.trim() !== '') {
      return;
    }

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus({ type: 'loading', message: '' });

    try {
      const result = await submitContactMessage(values);
      if (result.ok) {
        setStatus({ type: 'success', message: result.message });
        setValues(INITIAL_FORM);
        setErrors({});
      } else if (!result.configured) {
        setStatus({
          type: 'unconfigured',
          message: result.message,
        });
      } else {
        setStatus({
          type: 'error',
          message: result.message,
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message:
          'Network error while sending your message. Please verify your connection or email directly.',
      });
    }
  };

  const mailtoSubject = encodeURIComponent(values.subject || 'Portfolio Inquiry');
  const mailtoBody = encodeURIComponent(
    `Hi Kartikey,\n\n${values.message || ''}\n\nBest regards,\n${values.name || ''}`
  );
  const mailtoHref = `mailto:${PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

  const inputBaseClass =
    'w-full rounded border border-input-border bg-input-bg px-3 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-brand-ink focus:outline-none focus:ring-2 focus:ring-focus/25 transition-colors';

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full min-w-0 space-y-4">
      {!backendConfigured ? (
        <div
          role="note"
          className="flex items-start gap-2.5 rounded border border-warning-border bg-warning-bg px-3.5 py-3 text-xs sm:text-[13px] text-warning-text leading-relaxed min-w-0"
        >
          <Info
            className="w-4 h-4 shrink-0 mt-0.5 text-warning-icon"
            aria-hidden="true"
          />
          <div className="min-w-0 flex-1 break-words">
            <span className="font-semibold">Direct email recommended:</span> The automated contact
            API endpoint is not configured in this environment. You can validate your message
            here or{' '}
            <a
              href={`mailto:${PROFILE.email}`}
              className="font-semibold underline underline-offset-2 hover:opacity-85 break-all"
            >
              email {PROFILE.email}
            </a>{' '}
            directly.
          </div>
        </div>
      ) : null}

      {/* Honeypot field for spam protection */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={compact ? 'mobile-website' : 'desktop-website'}>Website</label>
        <input
          id={compact ? 'mobile-website' : 'desktop-website'}
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={handleChange}
        />
      </div>

      <div className={compact ? 'space-y-4' : 'grid grid-cols-1 sm:grid-cols-2 gap-4'}>
        <div className="min-w-0">
          <label
            htmlFor={compact ? 'mobile-name' : 'desktop-name'}
            className="block text-xs font-semibold text-ink-primary mb-1.5"
          >
            Full Name <span className="text-danger-icon">*</span>
          </label>
          <input
            id={compact ? 'mobile-name' : 'desktop-name'}
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Enter your name"
            value={values.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={`${inputBaseClass} ${errors.name ? 'border-danger-icon' : ''}`}
          />
          {errors.name ? (
            <p id="name-error" className="mt-1 text-xs text-danger-text">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className="min-w-0">
          <label
            htmlFor={compact ? 'mobile-email' : 'desktop-email'}
            className="block text-xs font-semibold text-ink-primary mb-1.5"
          >
            Email Address <span className="text-danger-icon">*</span>
          </label>
          <input
            id={compact ? 'mobile-email' : 'desktop-email'}
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Enter your email"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={`${inputBaseClass} ${errors.email ? 'border-danger-icon' : ''}`}
          />
          {errors.email ? (
            <p id="email-error" className="mt-1 text-xs text-danger-text">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="min-w-0">
        <label
          htmlFor={compact ? 'mobile-subject' : 'desktop-subject'}
          className="block text-xs font-semibold text-ink-primary mb-1.5"
        >
          Subject <span className="text-danger-icon">*</span>
        </label>
        <input
          id={compact ? 'mobile-subject' : 'desktop-subject'}
          type="text"
          name="subject"
          placeholder="e.g. Software Engineer Role / Interview Opportunity"
          value={values.subject}
          onChange={handleChange}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'subject-error' : undefined}
          className={`${inputBaseClass} ${errors.subject ? 'border-danger-icon' : ''}`}
        />
        {errors.subject ? (
          <p id="subject-error" className="mt-1 text-xs text-danger-text">
            {errors.subject}
          </p>
        ) : null}
      </div>

      <div className="min-w-0">
        <label
          htmlFor={compact ? 'mobile-message' : 'desktop-message'}
          className="block text-xs font-semibold text-ink-primary mb-1.5"
        >
          Message <span className="text-danger-icon">*</span>
        </label>
        <textarea
          id={compact ? 'mobile-message' : 'desktop-message'}
          name="message"
          rows={compact ? 4 : 5}
          placeholder="Write your message..."
          value={values.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={`${inputBaseClass} resize-y ${errors.message ? 'border-danger-icon' : ''}`}
        />
        {errors.message ? (
          <p id="message-error" className="mt-1 text-xs text-danger-text">
            {errors.message}
          </p>
        ) : null}
      </div>

      {status.type === 'success' ? (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded border border-success-border bg-success-bg px-3.5 py-2.5 text-sm text-success-text min-w-0"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-success-icon" />
          <span className="min-w-0 flex-1 break-words">{status.message}</span>
        </div>
      ) : null}

      {status.type === 'error' ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded border border-danger-border bg-danger-bg px-3.5 py-2.5 text-sm text-danger-text min-w-0"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-danger-icon" />
          <span className="min-w-0 flex-1 break-words">{status.message}</span>
        </div>
      ) : null}

      {status.type === 'unconfigured' ? (
        <div
          role="alert"
          className="flex flex-col gap-2.5 rounded border border-warning-border bg-warning-bg px-3.5 py-3 text-sm text-warning-text min-w-0"
        >
          <div className="flex items-start gap-2.5 min-w-0">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-warning-icon" />
            <span className="min-w-0 flex-1 break-words">{status.message}</span>
          </div>
          <div>
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-1.5 rounded bg-brand px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-hover transition-colors focus:outline-none focus:ring-2 focus:ring-focus/40"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              Open in Email Client
            </a>
          </div>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={status.type === 'loading'}
        className={`inline-flex items-center justify-center gap-2 rounded bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-hover disabled:opacity-60 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-focus/40 ${
          compact ? 'w-full' : 'w-full sm:w-auto'
        }`}
      >
        {status.type === 'loading' ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>Send Message</span>
          </>
        )}
      </button>
    </form>
  );
}
