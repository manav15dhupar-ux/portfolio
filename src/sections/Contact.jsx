import { useState } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { SectionHeading } from '../components/SectionHeading';
import { MagneticButton } from '../components/MagneticButton';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

function validateForm(values) {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please write a short message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }

  return errors;
}

/**
 * Section 04 — Contact
 * Real Web3Forms submission using VITE_WEB3FORMS_KEY from .env (never hardcoded).
 * Includes client-side validation, hidden honeypot checkbox, and loading / success / error states.
 */
export function Contact() {
  const prefersReduced = usePrefersReducedMotion();
  const [values, setValues] = useState({ name: '', email: '', message: '', botcheck: false });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [feedback, setFeedback] = useState('');

  const handleChange = (event) => {
    const { name, type, value, checked } = event.target;
    setValues((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === 'success' || status === 'error') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Silent drop if hidden honeypot is filled by a bot
    if (values.botcheck) {
      setStatus('success');
      setFeedback('Message received. Thank you for reaching out.');
      return;
    }

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;
    if (!accessKey || accessKey === 'your_web3forms_access_key_here') {
      setStatus('error');
      setFeedback(
        'Contact form is not configured yet. Please add VITE_WEB3FORMS_KEY to your .env file (or email me directly).'
      );
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Portfolio inquiry from ${values.name.trim()}`,
          from_name: values.name.trim(),
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
          botcheck: values.botcheck,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setFeedback('Thank you — your message has been sent. I’ll get back to you soon.');
        setValues({ name: '', email: '', message: '', botcheck: false });
        setErrors({});
      } else {
        setStatus('error');
        setFeedback(
          data.message || 'Something went wrong while sending your message. Please try emailing me directly.'
        );
      }
    } catch {
      setStatus('error');
      setFeedback('Network error — please check your connection or email me directly.');
    }
  };

  const reveal = (delay = 0) => ({
    initial: prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: prefersReduced ? 0 : 0.72, delay: prefersReduced ? 0 : delay, ease: EASE_EDITORIAL },
  });

  const inputBaseClass =
    'mt-2 w-full rounded-xl border border-border bg-card px-4 py-3 font-sans text-sm text-ink placeholder:text-ink/45 transition-colors duration-300 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-[1440px] border-t border-border px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <SectionHeading
        headingId="contact-heading"
        number="04"
        title="Get in"
        italicWord="touch"
        description="Open to ML and MLOps internships, collaborative builds, or conversations about interesting problems."
      />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Direct links & Resume */}
        <motion.div {...reveal(0.05)} className="flex flex-col justify-between gap-10 lg:col-span-5">
          <div className="divide-y divide-border border-y border-border">
            <div className="py-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                Email
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="editorial-link mt-1.5 font-sans text-base font-medium text-ink transition-colors hover:text-accent sm:text-lg"
              >
                {profile.email}
              </a>
            </div>

            <div className="py-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                LinkedIn
              </p>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link mt-1.5 font-sans text-base font-medium text-ink transition-colors hover:text-accent"
              >
                {profile.linkedinLabel} ↗
              </a>
            </div>

            <div className="py-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                GitHub
              </p>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link mt-1.5 font-sans text-base font-medium text-ink transition-colors hover:text-accent"
              >
                {profile.githubLabel} ↗
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <MagneticButton strength={0.16}>
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center gap-2.5 rounded-full border border-ink/25 bg-soft-pill px-6 py-3 font-sans text-sm font-medium text-ink transition-colors duration-300 hover:border-accent hover:bg-soft-hover"
              >
                Download Resume
                <span aria-hidden="true" className="font-mono text-xs">
                  ↓
                </span>
              </a>
            </MagneticButton>

            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 font-mono text-[11px] text-ink/85">
              <span aria-hidden="true" className="status-dot h-1.5 w-1.5 rounded-full bg-accent" />
              Open to internships
            </span>
          </div>
        </motion.div>

        {/* Right: Web3Forms contact form */}
        <motion.div {...reveal(0.12)} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-[24px] border border-border bg-card p-6 shadow-[var(--shadow-card)] sm:p-8 lg:p-10"
          >
            {/* Hidden spam honeypot field */}
            <input
              type="checkbox"
              name="botcheck"
              checked={values.botcheck}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-accent"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={`${inputBaseClass} ${errors.name ? 'border-accent' : ''}`}
                  required
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1.5 font-mono text-[11px] text-accent">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-accent"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className={`${inputBaseClass} ${errors.email ? 'border-accent' : ''}`}
                  required
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-1.5 font-mono text-[11px] text-accent">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6">
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-accent"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={values.message}
                onChange={handleChange}
                placeholder="Tell me about the role, project, or idea..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className={`${inputBaseClass} resize-y ${errors.message ? 'border-accent' : ''}`}
                required
              />
              {errors.message && (
                <p id="contact-message-error" className="mt-1.5 font-mono text-[11px] text-accent">
                  {errors.message}
                </p>
              )}
            </div>

            {/* Submit & feedback states */}
            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <MagneticButton>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-ink px-7 py-3 font-sans text-sm font-medium text-bg transition-colors duration-300 hover:bg-accent disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {status === 'submitting' ? (
                    <>
                      <span
                        aria-hidden="true"
                        className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-bg/35 border-t-bg"
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <span aria-hidden="true" className="text-soft">
                        →
                      </span>
                    </>
                  )}
                </button>
              </MagneticButton>

              <p className="font-mono text-[11px] text-ink/60">
                Delivered via Web3Forms
              </p>
            </div>

            {feedback && (
              <div
                role={status === 'error' ? 'alert' : 'status'}
                aria-live="polite"
                className={`mt-6 rounded-xl border px-4 py-3 font-sans text-sm ${
                  status === 'success'
                    ? 'border-ink/20 bg-soft-pill text-ink'
                    : 'border-accent/50 bg-bg text-accent'
                }`}
              >
                {feedback}
              </div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
