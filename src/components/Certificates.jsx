import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ExternalLink, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { getLenis } from '../utils/lenis';

function IssuerBadge({ id }) {
  switch (id) {
    case 'cert-google-ux':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7" aria-hidden="true">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
        </svg>
      );
    case 'cert-ibm-cybersecurity':
      return (
        <svg viewBox="0 0 64 26" className="w-9 h-5" aria-hidden="true">
          <text
            x="32"
            y="20"
            textAnchor="middle"
            fill="#1F70C1"
            fontFamily="Georgia, serif"
            fontWeight="900"
            fontSize="21"
            letterSpacing="1.5"
          >
            IBM
          </text>
        </svg>
      );
    case 'cert-cu-predictive-modeling':
      return (
        <svg viewBox="0 0 40 40" className="w-8 h-8" aria-hidden="true">
          <rect x="2" y="2" width="36" height="36" rx="8" fill="#18181B" />
          <text
            x="20"
            y="26"
            textAnchor="middle"
            fill="#CFB87C"
            fontFamily="Georgia, serif"
            fontWeight="800"
            fontSize="16"
          >
            CU
          </text>
        </svg>
      );
    case 'cert-buffalo-blockchain-basics':
      return (
        <svg viewBox="0 0 40 40" className="w-8 h-8" aria-hidden="true">
          <rect x="2" y="2" width="36" height="36" rx="8" fill="#005BBB" />
          <text
            x="20"
            y="26"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="system-ui, sans-serif"
            fontWeight="900"
            fontSize="16"
          >
            UB
          </text>
        </svg>
      );
    case 'cert-excelr-git':
      return (
        <svg viewBox="0 0 44 40" className="w-8 h-8" aria-hidden="true">
          <text
            x="22"
            y="26"
            textAnchor="middle"
            fill="#0284C7"
            fontFamily="system-ui, sans-serif"
            fontWeight="900"
            fontSize="17"
            letterSpacing="-0.5"
          >
            eX
          </text>
        </svg>
      );
    case 'cert-coursera-photoshop':
      return (
        <svg viewBox="0 0 40 40" className="w-8 h-8" aria-hidden="true">
          <circle cx="20" cy="20" r="17" fill="#0056D2" />
          <path
            d="M25.5 24.2c-1.2 1.2-2.9 1.9-4.9 1.9-3.9 0-6.8-2.7-6.8-6.1s2.9-6.1 6.8-6.1c2 0 3.7.7 4.9 1.9l-2.1 2.1c-.7-.7-1.6-1.1-2.8-1.1-2.1 0-3.7 1.4-3.7 3.2s1.6 3.2 3.7 3.2c1.2 0 2.1-.4 2.8-1.1l2.1 2.1z"
            fill="#FFFFFF"
          />
        </svg>
      );
    default:
      return <Award className="h-6 w-6 text-[#415A77]" />;
  }
}

export default function Certificates() {
  const { personal, certifications = [] } = portfolioData;
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
      }
    };

    const preventBackgroundScroll = (e) => {
      e.preventDefault();
    };

    if (selectedCert) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      getLenis()?.stop();
      window.addEventListener('keydown', handleKeyDown);
      window.addEventListener('wheel', preventBackgroundScroll, { passive: false });
      window.addEventListener('touchmove', preventBackgroundScroll, { passive: false });
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      getLenis()?.start();
    }

    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      getLenis()?.start();
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('wheel', preventBackgroundScroll);
      window.removeEventListener('touchmove', preventBackgroundScroll);
    };
  }, [selectedCert]);

  return (
    <div id="certificates" className="mt-16 pt-14 border-t border-[var(--border)]">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h3 className="fluid-h2 font-heading font-extrabold text-[var(--text)]">
          My <span className="text-[var(--accent)]">Certificates</span>
        </h3>
      </div>

      {certifications.length > 0 ? (
        <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-6">
          {certifications.map((cert, idx) => (
            <div
              key={cert.id || idx}
              className="card-depth rounded-3xl bg-[var(--surface)] p-6 flex flex-col justify-between min-h-[200px] w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] hover:-translate-y-0.5 hover:border-[var(--accent)]"
            >
              <div>
                {/* Top row: Small square cover/logo badge + Issuer & Title */}
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-2xl bg-white border border-[var(--border)] flex items-center justify-center shrink-0 shadow-xs overflow-hidden">
                    <IssuerBadge id={cert.id} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted)] truncate">
                      {cert.issuer}
                    </p>
                    <h4 className="mt-1 font-heading text-base font-bold text-[var(--text)] leading-snug">
                      {cert.title}
                    </h4>
                  </div>
                </div>

                {cert.date && (
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                    {cert.date}
                  </p>
                )}
              </div>

              {/* Bottom row: Verify link (left) + View Certificate pill button (right) */}
              <div className="mt-5 pt-4 border-t border-[var(--border)] flex items-center justify-between gap-3">
                {cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
                  >
                    <span>Verify</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                    Verified
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-[var(--accent)] hover:bg-[var(--accent-solid)] hover:text-white hover:border-[var(--accent-solid)] transition-all cursor-pointer shrink-0"
                >
                  View Certificate
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="max-w-xl mx-auto rounded-3xl bg-[var(--surface)] border border-dashed border-[var(--border)] p-8 text-center">
          <div className="mx-auto h-12 w-12 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center mb-3">
            <Award className="h-6 w-6" />
          </div>
          <p className="text-sm font-medium text-[var(--muted)]">
            Certificates will appear here as soon as they are added.
          </p>
        </div>
      )}

      {/* Certificate Preview Modal (portaled to body so it sits above all sections and navbar) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedCert && (
              <motion.div
                data-lenis-prevent
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setSelectedCert(null)}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 sm:p-6"
                role="dialog"
                aria-modal="true"
                aria-label={selectedCert.title}
              >
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-4xl rounded-3xl bg-[var(--surface)] border border-[var(--border)] p-5 sm:p-7 shadow-2xl"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4 mb-5">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">
                        {selectedCert.issuer}
                      </span>
                      <h4 className="font-heading text-lg sm:text-xl font-bold text-[var(--text)] mt-0.5">
                        {selectedCert.title}
                      </h4>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {selectedCert.pdf && (
                        <a
                          href={selectedCert.pdf}
                          target="_blank"
                          rel="noreferrer"
                          className="h-9 px-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] text-xs font-bold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] inline-flex items-center gap-1.5 transition-colors"
                        >
                          <span>Open PDF</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {selectedCert.credentialUrl && (
                        <a
                          href={selectedCert.credentialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="h-9 px-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] text-xs font-bold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] inline-flex items-center gap-1.5 transition-colors"
                        >
                          <span>Verify</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedCert(null)}
                        className="h-9 w-9 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)] hover:border-[var(--accent)] flex items-center justify-center cursor-pointer transition-colors"
                        aria-label="Close certificate preview"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {selectedCert.image ? (
                    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-alt)]">
                      <img
                        src={selectedCert.image}
                        alt={selectedCert.title}
                        className="w-full max-h-[70vh] object-contain mx-auto"
                      />
                    </div>
                  ) : selectedCert.pdf ? (
                    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-white">
                      <iframe
                        src={`${selectedCert.pdf}#toolbar=0&navpanes=0&view=FitH`}
                        title={selectedCert.title}
                        className="w-full h-[70vh] min-h-[420px]"
                      />
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-alt)] p-7 sm:p-10 text-center space-y-4">
                      <div className="mx-auto h-14 w-14 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center">
                        <Award className="h-7 w-7" />
                      </div>

                      <div className="space-y-1">
                        <p className="text-xs font-bold uppercase tracking-widest text-[var(--muted)]">
                          Certificate of Completion
                        </p>
                        <p className="font-heading text-xl sm:text-2xl font-bold text-[var(--text)]">
                          {personal.name}
                        </p>
                      </div>

                      <p className="text-sm sm:text-base text-[var(--muted)] max-w-md mx-auto leading-relaxed">
                        Successfully completed <strong className="text-[var(--text)]">{selectedCert.title}</strong> offered by{' '}
                        <strong className="text-[var(--text)]">{selectedCert.issuer}</strong>
                        {selectedCert.date ? ` (${selectedCert.date})` : ''}.
                      </p>

                      {selectedCert.credentialId && (
                        <div className="pt-2">
                          <span className="inline-flex items-center rounded-full bg-[var(--surface)] border border-[var(--border)] px-4 py-1.5 text-xs font-mono font-semibold text-[var(--muted)]">
                            Credential ID: {selectedCert.credentialId}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
