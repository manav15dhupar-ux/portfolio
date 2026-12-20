import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { MagneticButton } from '../components/MagneticButton';
import { usePrefersReducedMotion } from '../hooks/useReducedMotion';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const IST_OFFSET_MINUTES = 330; // UTC+5:30

function getPuneClockData() {
  const now = new Date();
  const timeStr = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(now);

  const dateParts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).formatToParts(now);

  const weekday = dateParts.find((p) => p.type === 'weekday')?.value || '';
  const day = dateParts.find((p) => p.type === 'day')?.value || '';
  const month = dateParts.find((p) => p.type === 'month')?.value || '';

  // Compute visitor offset difference relative to IST (UTC+5:30)
  let offsetNote = null;
  const rawTzOffset = now.getTimezoneOffset();
  if (Number.isFinite(rawTzOffset)) {
    const visitorOffsetMinutes = -rawTzOffset;
    const diff = visitorOffsetMinutes - IST_OFFSET_MINUTES;
    if (diff === 0) {
      offsetNote = 'Same time zone as me';
    } else {
      const absDiff = Math.abs(diff);
      const hours = Math.floor(absDiff / 60);
      const minutes = absDiff % 60;
      const parts = [];
      if (hours > 0) parts.push(`${hours}h`);
      if (minutes > 0) parts.push(`${minutes}m`);
      const direction = diff > 0 ? 'ahead of' : 'behind';
      offsetNote = `You're ${parts.join(' ')} ${direction} me`;
    }
  }

  return {
    timeStr,
    dateStr: `${weekday}, ${day} ${month}`,
    dateTime: now.toISOString(),
    offsetNote,
  };
}

function LocalTimeChip() {
  const [clock, setClock] = useState(null);

  useEffect(() => {
    setClock(getPuneClockData());
    const intervalId = window.setInterval(() => {
      setClock(getPuneClockData());
    }, 30_000);
    return () => window.clearInterval(intervalId);
  }, []);

  if (!clock) {
    return (
      <div
        aria-hidden="true"
        className="min-h-[54px] w-full max-w-[340px] rounded-2xl border border-bg/20 bg-soft/15 px-4 py-2.5"
      />
    );
  }

  return (
    <div className="inline-flex min-h-[54px] max-w-full flex-col gap-0.5 rounded-2xl border border-bg/20 bg-soft/15 px-4 py-2.5 font-mono text-[11px] leading-snug text-bg">
      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-soft"
        />
        <span>Pune, India</span>
        <span aria-hidden="true" className="text-bg/50">
          ·
        </span>
        <time dateTime={clock.dateTime}>{clock.timeStr} IST</time>
        <span aria-hidden="true" className="text-bg/50">
          ·
        </span>
        <span>{clock.dateStr}</span>
      </div>
      {clock.offsetNote && (
        <span className="pl-3 text-[10px] text-bg/70">{clock.offsetNote}</span>
      )}
    </div>
  );
}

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
 * Section 04 — Contact (Dark --ink band)
 * - Huge Cormorant Garamond statement: "Let's build something."
 * - Email / LinkedIn / GitHub / Resume rendered as crisp pill links
 * - Web3Forms contact form housed inside a --bg rounded-[28px] card
 *   reading VITE_WEB3FORMS_KEY from .env (never hardcoded)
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

    // Silent drop if hidden honeypot is checked by a bot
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
    viewport: { once: true, amount: 0.12 },
    transition: {
      duration: prefersReduced ? 0 : 0.72,
      delay: prefersReduced ? 0 : delay,
      ease: EASE_EDITORIAL,
    },
  });

  const inputBaseClass =
    'mt-2 w-full rounded-2xl border border-border bg-card px-4 py-3 font-sans text-sm text-ink placeholder:text-ink/45 transition-colors duration-300 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25';

  const pillClass =
    'inline-flex items-center gap-2 rounded-full border border-bg/20 bg-bg/5 px-4 py-2.5 font-sans text-xs font-medium text-bg transition-colors duration-300 hover:border-soft hover:bg-soft hover:text-ink';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full bg-ink text-bg"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left: Huge serif line + live IST chip + pill links */}
          <motion.div {...reveal(0.04)} className="flex flex-col items-start gap-7 lg:col-span-6">
            <div>
              <h2
                id="contact-heading"
                className="font-display text-[clamp(3.3rem,7.2vw,6.2rem)] font-normal leading-[0.94] tracking-[-0.025em] text-bg"
              >
                Let&rsquo;s build
                <span className="block italic text-soft">
                  something
                  <span aria-hidden="true" className="ml-[-0.03em] not-italic text-[0.65em] text-bg">
                    .
                  </span>
                </span>
              </h2>

              <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-bg/80">
                Open to ML and MLOps internships, collaborative builds, or conversations about interesting problems.
              </p>
            </div>

            {/* Live IST clock chip (no aria-live so screen readers aren't interrupted) */}
            <LocalTimeChip />

            {/* Email / LinkedIn / GitHub / Resume pill links */}
            <div className="flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className={pillClass}>
                <span>{profile.email}</span>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={pillClass}
              >
                <span>LinkedIn</span>
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className={pillClass}
              >
                <span>GitHub</span>
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-full border border-soft bg-soft px-4 py-2.5 font-sans text-xs font-medium text-ink transition-colors duration-300 hover:bg-bg"
              >
                <span>Download Resume</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Web3Forms contact form on a --bg card */}
          <motion.div {...reveal(0.12)} className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[28px] border border-bg/20 bg-bg p-6 text-ink shadow-[0_32px_70px_-34px_rgba(20,28,31,0.6)] sm:p-8 lg:p-9"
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

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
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

              <div className="mt-5">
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

                <p className="font-sans text-xs text-ink/60">
                  Delivered via Web3Forms
                </p>
              </div>

              {feedback && (
                <div
                  role={status === 'error' ? 'alert' : 'status'}
                  aria-live="polite"
                  className={`mt-6 rounded-2xl border px-4 py-3 font-sans text-sm ${
                    status === 'success'
                      ? 'border-ink/20 bg-soft-pill text-ink'
                      : 'border-accent/50 bg-card text-accent'
                  }`}
                >
                  {feedback}
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
