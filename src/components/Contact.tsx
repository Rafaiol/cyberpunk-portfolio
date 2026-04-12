import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion, AnimatePresence } from 'framer-motion';
import SciFiReveal from './SciFiReveal';

/* ─── EmailJS Configuration ───────────────────────────────────────────────── */
/*
  To set up EmailJS:
  1. Go to https://www.emailjs.com and create a free account
  2. Add a Service (Gmail) → copy your SERVICE_ID
  3. Create an Email Template → copy your TEMPLATE_ID
     Template variables to use: {{from_name}}, {{from_email}}, {{message}}
     Set "To Email" to: alpha8anis@gmail.com
  4. Copy your PUBLIC_KEY from Account > API Keys
  5. Replace the placeholders below with your actual values
*/
const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID  || 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  || 'YOUR_PUBLIC_KEY';

/* ─── Types ────────────────────────────────────────────────────────────────── */
type Status = 'idle' | 'sending' | 'success' | 'error';

/* ─── Cyberpunk Clip-Path Button ─────────────────────────────────────────── */
const CYBER_CLIP = 'polygon(0 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0% 100%)';

function CyberTransmitButton({
  status,
  onClick,
}: {
  status: Status;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  const accent =
    status === 'success' ? '#34d399'
    : status === 'error'   ? '#ff4d6d'
    : '#8ff5ff';

  const label =
    status === 'sending' ? 'TRANSMITTING…'
    : status === 'success' ? 'DATA SENT ✓'
    : status === 'error'   ? 'RETRY SIGNAL'
    : 'TRANSMIT DATA';

  const disabled = status === 'sending' || status === 'success';

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label="Transmit Data"
      style={
        {
          '--accent': accent,
          '--corner': '10px',
          '--border': '1.5px',
          '--clip': CYBER_CLIP,
        } as React.CSSProperties
      }
      className="cyber-transmit-btn w-full sm:w-auto mt-4 sm:mt-0 items-center justify-center"
    >
      {/* Backdrop layer */}
      <span className="cyber-transmit-backdrop">
        <span className="cyber-transmit-corner" />
      </span>

      {/* KBD badge */}
      <span className="cyber-transmit-kbd">
        {status === 'sending' ? (
          <svg className="cyber-transmit-spinner" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
          </svg>
        ) : status === 'success' ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 2L11 13" /><path d="M22 2L15 22 11 13 2 9l20-7z" />
          </svg>
        )}
      </span>

      {/* Label */}
      <span className="cyber-transmit-label">{label}</span>

      {/* Glitch layer – only on hover when idle */}
      {hovered && !disabled && (
        <span className="cyber-transmit-glitch" aria-hidden="true">
          <span className="cyber-transmit-backdrop"><span className="cyber-transmit-corner" /></span>
          <span className="cyber-transmit-kbd">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 2L11 13" /><path d="M22 2L15 22 11 13 2 9l20-7z" />
            </svg>
          </span>
          <span className="cyber-transmit-label">TRANSMIT DATA</span>
        </span>
      )}
    </button>
  );
}

/* ─── Input Field ─────────────────────────────────────────────────────────── */
function CyberInput({
  label,
  accent,
  children,
}: {
  label: string;
  accent: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label className="font-inter text-[10px] text-[#a7aabc] uppercase tracking-[0.2em] block">
        {label}
      </label>
      <div
        className="cyber-input-wrapper"
        style={{ '--input-accent': accent } as React.CSSProperties}
      >
        {children}
      </div>
    </div>
  );
}

/* ─── Main Contact Component ──────────────────────────────────────────────── */
const Contact = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [fields, setFields] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    // Basic validation
    if (!fields.name.trim() || !fields.email.trim() || !fields.message.trim()) {
      setError('All fields are required.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      setError('Invalid email address.');
      return;
    }

    setError('');
    setStatus('sending');

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name:       fields.name,
          from_email: fields.email,
          email:      fields.email,
          title:      'New Portfolio Message',
          message:    fields.message,
        },
        EMAILJS_PUBLIC_KEY,
      );
      setStatus('success');
      setFields({ name: '', email: '', message: '' });
      // Reset to idle after 4 seconds
      setTimeout(() => setStatus('idle'), 4000);
    } catch (err: unknown) {
      console.error('EmailJS error:', err);
      if (typeof err === 'object' && err !== null && 'text' in err) {
        console.error('EmailJS error details:', (err as { text: string }).text);
      }
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3500);
    }
  };

  return (
    <section id="contact" className="relative py-24 bg-transparent z-10 border-t border-[#8ff5ff]/10 overflow-hidden">

      {/* Ambient glow */}
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[#8ff5ff]/5 blur-[150px] pointer-events-none" />
      <div className="absolute top-1/3 left-0 w-1/3 h-1/3 bg-[#ff51fa]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <SciFiReveal direction="up">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-[#8ff5ff]" />
              <span className="font-inter text-[#8ff5ff] text-sm font-bold uppercase tracking-widest">Ping Function</span>
              <div className="h-[1px] w-12 bg-[#8ff5ff]" />
            </div>
            <h2 className="font-space-grotesk text-4xl md:text-5xl font-bold text-white uppercase tracking-tight mb-4">
              <span className="glitch-wrapper" data-text="INITIALIZE CONNECTION">
                <span className="glitch-text">
                  Initialize{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8ff5ff] to-[#ff51fa]">
                    Connection
                  </span>
                </span>
              </span>
            </h2>
            <p className="font-manrope text-[#a7aabc] text-lg max-w-2xl mx-auto leading-relaxed">
              Neural link is open for new opportunities, collaborations, and queries. Send a data packet to initiate the handshake protocol.
            </p>
          </div>
        </SciFiReveal>

        {/* Form Board */}
        <SciFiReveal direction="up" delay={0.2}>
          <div className="bg-[#0d1124]/90 backdrop-blur-xl border border-[#727585]/20 p-6 sm:p-8 md:p-12 rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.7)] relative overflow-hidden">

            {/* Top accent bar */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#8ff5ff]/60 to-transparent" />

            {/* Corner decoration */}
            <div className="absolute top-0 right-0 w-16 h-16 border-t-[1.5px] border-r-[1.5px] border-[#8ff5ff]/40 rounded-tr-xl" />
            <div className="absolute bottom-0 left-0 w-16 h-16 border-b-[1.5px] border-l-[1.5px] border-[#ff51fa]/30 rounded-bl-xl" />

            <form ref={formRef} className="space-y-7" onSubmit={e => e.preventDefault()}>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                <CyberInput label="Identifier [Name]" accent="#8ff5ff">
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={fields.name}
                    onChange={handleChange}
                    className="cyber-input"
                    placeholder="Enter alias"
                    autoComplete="name"
                  />
                </CyberInput>

                <CyberInput label="Routing [Email]" accent="#ff51fa">
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={fields.email}
                    onChange={handleChange}
                    className="cyber-input"
                    placeholder="Enter secure address"
                    autoComplete="email"
                  />
                </CyberInput>
              </div>

              <CyberInput label="Payload [Message]" accent="#d575ff">
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={fields.message}
                  onChange={handleChange}
                  className="cyber-input resize-none"
                  placeholder="Enter encrypted message contents"
                />
              </CyberInput>

              {/* Error */}
              <AnimatePresence>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="font-inter text-[11px] text-[#ff4d6d] uppercase tracking-widest"
                  >
                    ⚠ {error}
                  </motion.p>
                )}
              </AnimatePresence>

              {/* Footer row */}
              <div className="pt-2 flex flex-col sm:flex-row items-center sm:justify-between gap-4">
                {/* Status label */}
                <div className="order-2 sm:order-1 h-6">
                  <AnimatePresence mode="wait">
                    {status === 'success' && (
                      <motion.span
                        key="ok"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="font-inter text-[11px] text-[#34d399] uppercase tracking-widest"
                      >
                        ✓ Transmission successful
                      </motion.span>
                    )}
                    {status === 'error' && (
                      <motion.span
                        key="err"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="font-inter text-[11px] text-[#ff4d6d] uppercase tracking-widest"
                      >
                        ✗ Signal lost — retry
                      </motion.span>
                    )}
                    {(status === 'idle' || status === 'sending') && (
                      <motion.span
                        key="idle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="font-inter text-[10px] text-[#727585] uppercase tracking-[0.2em]"
                      >
                        Secured channel · alpha8anis@gmail.com
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                <div className="order-1 sm:order-2 w-full sm:w-auto">
                  <CyberTransmitButton status={status} onClick={handleSubmit} />
                </div>
              </div>

            </form>
          </div>
        </SciFiReveal>

      </div>

      {/* Inline styles for the cyber button + inputs */}
      <style>{`
        /* ── Cyber Transmit Button ────────────────────────────── */
        .cyber-transmit-btn {
          --accent: #8ff5ff;
          --corner: 10px;
          --border: 1.5px;
          --clip: polygon(
            0 0, 100% 0,
            100% calc(100% - var(--corner)),
            calc(100% - var(--corner)) 100%,
            0% 100%
          );
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.65rem 1.25rem;
          background: transparent;
          border: 0;
          cursor: pointer;
          font-family: 'Space Grotesk', sans-serif;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--accent);
          clip-path: var(--clip);
          transition: color 0.2s ease;
          min-width: 190px;
        }
        .cyber-transmit-btn:disabled {
          cursor: not-allowed;
          opacity: 0.8;
        }
        .cyber-transmit-btn:not(:disabled):hover {
          color: #0a0e1a;
        }
        .cyber-transmit-btn:not(:disabled):hover .cyber-transmit-backdrop {
          background: var(--accent);
        }
        .cyber-transmit-btn:not(:disabled):hover .cyber-transmit-corner::after {
          background: #0a0e1a;
        }
        .cyber-transmit-btn:not(:disabled):hover .cyber-transmit-corner::before {
          border-color: #0a0e1a;
        }
        .cyber-transmit-btn:not(:disabled):hover .cyber-transmit-kbd {
          background: #0a0e1a;
          color: var(--accent);
        }

        .cyber-transmit-backdrop {
          position: absolute;
          inset: 0;
          z-index: -1;
          clip-path: var(--clip);
          background: color-mix(in srgb, var(--accent) 6%, #0a0e1a 94%);
          border: var(--border) solid transparent;
          /* accent border via mask trick */
          --mask-clip: var(--clip);
          transition: background 0.2s ease;
        }
        .cyber-transmit-backdrop::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--accent);
          clip-path: var(--clip);
          mask:
            linear-gradient(#0000 0% 100%),
            linear-gradient(#fff 0% 100%);
          mask-clip: padding-box, border-box;
          mask-repeat: no-repeat;
          mask-composite: intersect;
          border: var(--border) solid transparent;
        }

        .cyber-transmit-corner {
          position: absolute;
          bottom: 0;
          right: 0;
          width: var(--corner);
          height: var(--corner);
          overflow: visible;
        }
        .cyber-transmit-corner::after {
          content: '';
          position: absolute;
          width: calc(var(--border) * 2);
          height: 200%;
          top: 50%;
          left: 50%;
          translate: -50% -50%;
          transform: rotate(135deg);
          background: var(--accent);
          transition: background 0.2s ease;
        }

        .cyber-transmit-kbd {
          display: inline-grid;
          place-items: center;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: var(--accent);
          color: #0a0e1a;
          flex-shrink: 0;
          transition: background 0.2s ease, color 0.2s ease;
        }
        .cyber-transmit-kbd svg {
          width: 62%;
          height: 62%;
        }

        .cyber-transmit-label {
          position: relative;
          z-index: 1;
        }

        /* Glitch overlay */
        .cyber-transmit-glitch {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.65rem 1.25rem;
          pointer-events: none;
          color: var(--accent);
          animation: cyber-glitch 1.8s infinite;
          clip-path: var(--clip);
        }
        @keyframes cyber-glitch {
          0%   { clip-path: polygon(0 2%, 100% 2%, 100% 95%, 95% 95%, 95% 90%, 85% 90%, 85% 95%, 8% 95%, 0 70%); transform: translate(0, 0); }
          4%   { clip-path: polygon(0 78%, 100% 78%, 100% 100%, 95% 100%, 95% 90%, 85% 90%, 85% 100%, 8% 100%, 0 78%); transform: translate(-4%, 0); }
          8%   { clip-path: polygon(0 78%, 100% 78%, 100% 100%, 95% 100%, 95% 90%, 85% 90%, 85% 100%, 8% 100%, 0 78%); transform: translate(4%, 0); }
          12%  { clip-path: polygon(0 44%, 100% 44%, 100% 54%, 95% 54%, 95% 54%, 85% 54%, 85% 54%, 8% 54%, 0 54%); transform: translate(4%, 0); }
          16%  { clip-path: polygon(0 44%, 100% 44%, 100% 54%, 95% 54%, 95% 54%, 85% 54%, 85% 54%, 8% 54%, 0 54%); transform: translate(0, 0); }
          20%  { clip-path: polygon(0 0, 100% 0, 100% 0, 95% 0, 95% 0, 85% 0, 85% 0, 8% 0, 0 0); transform: translate(0, 0); }
          50%  { clip-path: polygon(0 40%, 100% 40%, 100% 85%, 95% 85%, 95% 85%, 85% 85%, 85% 85%, 8% 85%, 0 70%); transform: translate(-4%, 0); }
          60%  { clip-path: polygon(0 63%, 100% 63%, 100% 80%, 95% 80%, 95% 80%, 85% 80%, 85% 80%, 8% 80%, 0 70%); transform: translate(0, 0); }
          100% { clip-path: polygon(0 0, 100% 0, 100% 0, 95% 0, 95% 0, 85% 0, 85% 0, 8% 0, 0 0); }
        }

        @keyframes cyber-spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        .cyber-transmit-spinner {
          animation: cyber-spin 1s linear infinite;
        }

        /* ── Cyber Input ─────────────────────────────────────── */
        .cyber-input-wrapper {
          position: relative;
        }
        .cyber-input-wrapper::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(
            90deg,
            var(--input-accent, #8ff5ff) 0%,
            transparent 100%
          );
          opacity: 0;
          transition: opacity 0.3s ease, transform 0.3s ease;
          transform: scaleX(0);
          transform-origin: left;
        }
        .cyber-input-wrapper:focus-within::after {
          opacity: 1;
          transform: scaleX(1);
        }

        .cyber-input {
          width: 100%;
          display: block;
          background: #07091280;
          border: 0;
          border-bottom: 2px solid rgba(114, 117, 133, 0.25);
          padding: 0.75rem 1rem;
          color: #fff;
          font-family: 'Space Grotesk', sans-serif;
          font-size: 0.875rem;
          letter-spacing: 0.02em;
          outline: none;
          transition: border-color 0.25s ease, background 0.25s ease;
        }
        .cyber-input::placeholder {
          color: rgba(114, 117, 133, 0.5);
          font-size: 0.8rem;
        }
        .cyber-input:focus {
          border-bottom-color: transparent;
          background: rgba(143, 245, 255, 0.04);
        }

        @media (prefers-reduced-motion: reduce) {
          .cyber-transmit-glitch,
          .cyber-transmit-spinner { animation: none !important; }
          .cyber-transmit-btn, .cyber-input, .cyber-input-wrapper::after { transition: none !important; }
        }
      `}</style>
    </section>
  );
};

export default Contact;
