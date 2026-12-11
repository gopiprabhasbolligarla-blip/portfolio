import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Mail, MapPin, AlertCircle, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { portfolioData } from '../data/portfolio';
import SectionReveal from './SectionReveal';

export default function Contact() {
  const { personal, contact } = portfolioData;

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'
  const [customError, setCustomError] = useState('');
  const [copied, setCopied] = useState(false);

  const nameInputRef = useRef(null);
  const emailInputRef = useRef(null);
  const messageInputRef = useRef(null);
  const statusRef = useRef(null);
  const lastSubmitRef = useRef(0);

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) {
      errs.name = 'Please provide your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      errs.email = 'Please provide your email address.';
    } else if (!emailPattern.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) {
      errs.message = 'Please write a message.';
    }
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCustomError('');

    // Honeypot check: silently ignore bots without sending
    if (honeypot.trim() !== '') {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => statusRef.current?.focus(), 50);
      return;
    }

    // Validate fields first so empty/invalid inputs always show inline errors
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      if (validationErrors.name) {
        nameInputRef.current?.focus();
      } else if (validationErrors.email) {
        emailInputRef.current?.focus();
      } else if (validationErrors.message) {
        messageInputRef.current?.focus();
      }
      return;
    }

    setErrors({});

    // Client-side rate limiting: 30-second cooldown
    const now = Date.now();
    if (now - lastSubmitRef.current < 30000) {
      setStatus('error');
      setCustomError('Please wait a moment before sending another message.');
      setTimeout(() => statusRef.current?.focus(), 50);
      return;
    }

    const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
    if (!endpoint) {
      if (import.meta.env.DEV) {
        console.warn('VITE_FORM_ENDPOINT is missing. Please set it in your .env file.');
      }
      setStatus('error');
      setTimeout(() => statusRef.current?.focus(), 50);
      return;
    }

    setStatus('sending');

    try {
      const data = new FormData();
      data.append('name', formData.name.trim());
      data.append('email', formData.email.trim());
      data.append('message', formData.message.trim());

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: data,
      });

      if (response.ok) {
        lastSubmitRef.current = Date.now();
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setErrors({});
        setTimeout(() => statusRef.current?.focus(), 50);
      } else {
        const errorData = await response.json().catch(() => null);
        if (errorData && errorData.error) {
          setCustomError(errorData.error);
        }
        setStatus('error');
        setTimeout(() => statusRef.current?.focus(), 50);
      }
    } catch (err) {
      setStatus('error');
      setTimeout(() => statusRef.current?.focus(), 50);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-24 lg:py-28 bg-[var(--bg-alt)] border-t border-[var(--border)] text-[var(--text)] transition-colors duration-200"
    >
      <div className="container-custom relative z-10">
        <SectionReveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="fluid-h2 font-heading font-extrabold text-[var(--text)]">
              Get In <span className="text-[var(--accent)]">Touch</span>
            </h2>
            <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
              {contact.note}
            </p>
          </div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* LEFT: Contact Info Cards & Social Squares */}
            <div className="lg:col-span-5 space-y-4">
              {/* Email Card */}
              <div className="card-depth rounded-2xl p-5 flex items-start gap-4">
                <div className="h-11 w-11 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
                    Email
                  </span>
                  <div className="mt-1 flex flex-wrap items-center gap-2.5">
                    <a
                      href={`mailto:${personal.email}`}
                      className="text-sm sm:text-base font-bold text-[var(--text)] hover:text-[var(--accent)] transition-colors break-words"
                    >
                      {personal.email}
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="px-2.5 py-1 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--accent)] transition-colors cursor-pointer text-xs font-semibold flex items-center gap-1 shrink-0"
                      aria-label="Copy email address"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                          <span className="text-emerald-500">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Location Card */}
              <div className="card-depth rounded-2xl p-5 flex items-start gap-4">
                <div className="h-11 w-11 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--muted)]">
                    Location
                  </span>
                  <p className="mt-1 text-sm sm:text-base font-bold text-[var(--text)]">
                    Tirupati, India
                  </p>
                </div>
              </div>

              {/* Social Icon Squares */}
              <div className="pt-2 flex items-center gap-3">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="card-depth h-12 w-12 rounded-2xl flex items-center justify-center text-[var(--text)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
                >
                  <GithubIcon className="h-5 w-5" />
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="card-depth h-12 w-12 rounded-2xl flex items-center justify-center text-[var(--text)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
                >
                  <LinkedinIcon className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* RIGHT: Formspree Contact Form Card */}
            <div className="lg:col-span-7 card-depth rounded-3xl p-7 sm:p-9 relative overflow-hidden">
              {/* Subtle top-right quarter-circle tint */}
              <div
                className="pointer-events-none absolute top-0 right-0 w-28 h-28 bg-[var(--accent-faint)] -mr-14 -mt-14 rounded-full"
                aria-hidden="true"
              />

              <form onSubmit={handleSubmit} noValidate className="relative space-y-5">
                {/* Honeypot */}
                <div
                  style={{
                    position: 'absolute',
                    opacity: 0,
                    pointerEvents: 'none',
                    width: 0,
                    height: 0,
                    overflow: 'hidden',
                    zIndex: -1,
                  }}
                  aria-hidden="true"
                >
                  <label htmlFor="contact-gotcha">Do not fill this field</label>
                  <input
                    id="contact-gotcha"
                    type="text"
                    name="_gotcha"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {/* Status Announcements */}
                <AnimatePresence mode="wait">
                  {status === 'success' && (
                    <motion.div
                      key="success-msg"
                      ref={statusRef}
                      tabIndex={-1}
                      role="status"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="p-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-medium text-sm sm:text-base outline-none flex items-center gap-3"
                    >
                      <Check className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>Thanks! I'll reply soon.</span>
                    </motion.div>
                  )}

                  {status === 'error' && (
                    <motion.div
                      key="error-msg"
                      ref={statusRef}
                      tabIndex={-1}
                      role="alert"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="p-4 rounded-2xl border border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400 font-medium text-sm sm:text-base outline-none flex items-start gap-3"
                    >
                      <AlertCircle className="h-5 w-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                      <div>
                        <p>
                          {customError || (
                            <>
                              Something went wrong. Please email me directly at{' '}
                              <a
                                href={`mailto:${personal.email}`}
                                className="underline font-semibold hover:text-[var(--text)] transition-colors"
                              >
                                {personal.email}
                              </a>
                              .
                            </>
                          )}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold uppercase tracking-wider text-[var(--muted)] mb-2"
                  >
                    Name
                  </label>
                  <input
                    ref={nameInputRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    disabled={status === 'sending'}
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: null });
                    }}
                    placeholder="Your name"
                    className={`w-full rounded-xl border bg-[var(--surface-2)] px-4 py-3 text-base text-[var(--text)] placeholder-[var(--muted)]/50 transition-colors focus:outline-none focus:border-[var(--accent)] focus:ring-[3px] focus:ring-[var(--accent-soft)] disabled:opacity-60 disabled:cursor-not-allowed ${
                      errors.name ? 'border-rose-500' : 'border-[var(--border)]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-500 font-medium">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold uppercase tracking-wider text-[var(--muted)] mb-2"
                  >
                    Email
                  </label>
                  <input
                    ref={emailInputRef}
                    id="contact-email"
                    name="email"
                    type="email"
                    disabled={status === 'sending'}
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: null });
                    }}
                    placeholder="Your email address"
                    className={`w-full rounded-xl border bg-[var(--surface-2)] px-4 py-3 text-base text-[var(--text)] placeholder-[var(--muted)]/50 transition-colors focus:outline-none focus:border-[var(--accent)] focus:ring-[3px] focus:ring-[var(--accent-soft)] disabled:opacity-60 disabled:cursor-not-allowed ${
                      errors.email ? 'border-rose-500' : 'border-[var(--border)]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-500 font-medium">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold uppercase tracking-wider text-[var(--muted)] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    ref={messageInputRef}
                    id="contact-message"
                    name="message"
                    rows={4}
                    disabled={status === 'sending'}
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: null });
                    }}
                    placeholder="What would you like to discuss?"
                    className={`w-full rounded-xl border bg-[var(--surface-2)] px-4 py-3 text-base text-[var(--text)] placeholder-[var(--muted)]/50 resize-none transition-colors focus:outline-none focus:border-[var(--accent)] focus:ring-[3px] focus:ring-[var(--accent-soft)] disabled:opacity-60 disabled:cursor-not-allowed ${
                      errors.message ? 'border-rose-500' : 'border-[var(--border)]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-500 font-medium">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="btn-primary w-full py-3.5 text-base font-bold cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                >
                  <Send className="h-4 w-4" />
                  <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
