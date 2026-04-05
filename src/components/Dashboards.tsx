import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import SciFiReveal from './SciFiReveal';

/* ─────────────────────────────────────────────────────────
   Dashboard data – pulled from the actual README / source
   🔗 UPDATE the `liveUrl` fields with your deployed URLs
   ───────────────────────────────────────────────────────── */
const dashboards = [
  {
    id: 'DB-01',
    codename: 'HOPE',
    title: 'Hope HR Dashboard',
    subtitle: 'Human Capital Intelligence Platform',
    tagline:
      'A multi-page HR analytics suite built with React, TypeScript, and Recharts. Provides real-time workforce insights — employer headcounts, department analytics, activity grids, interactive trading views, and animated Framer Motion page transitions across three distinct modules.',
    stack: ['React', 'TypeScript', 'Recharts', 'Framer Motion', 'Tailwind CSS', 'Vite'],
    metrics: [
      { label: 'Modules', value: '3' },
      { label: 'Components', value: '40+' },
      { label: 'Chart Types', value: '5' },
    ],
    accent: '#C4F042',
    accentDim: 'rgba(196,240,66,0.08)',
    accentBorder: 'rgba(196,240,66,0.25)',
    accentRgb: '196,240,66',
    bgPattern: 'hope',
    category: 'HR Analytics',
    features: ['Half-donut analytics', 'Live sparklines', 'Calendar scheduler', 'Activity heat-grid'],
    // 🔗 Replace with your deployed URL
    liveUrl: 'https://hope-dashboard-sand.vercel.app',
  },
  {
    id: 'DB-02',
    codename: 'NEXUS',
    title: 'Financial & Crypto Portfolio',
    subtitle: 'Intelligent Wealth Management Platform',
    tagline:
      'A sophisticated financial intelligence platform combining real-time cryptocurrency portfolio tracking with an embedded AI assistant (GPT-4o). Features candlestick charting, arc portfolio gauges, donut spending overviews, and a live crypto transfer ledger — all orchestrated with staggered Framer Motion animations.',
    stack: ['React', 'TypeScript', 'Shadcn UI', 'Framer Motion', 'Custom Charts', 'Tailwind CSS'],
    metrics: [
      { label: 'Portfolios', value: '2' },
      { label: 'AI Models', value: '4' },
      { label: 'Chart Types', value: '4' },
    ],
    accent: '#818cf8',
    accentDim: 'rgba(129,140,248,0.08)',
    accentBorder: 'rgba(129,140,248,0.25)',
    accentRgb: '129,140,248',
    bgPattern: 'nexus',
    category: 'FinTech',
    features: ['AI trading assistant', 'Candlestick graphs', 'Arc portfolio gauge', 'Crypto ledger'],
    // 🔗 Replace with your deployed URL
    liveUrl: 'https://financial-and-cryptocurrency-portfolio-management.vercel.app',
  },
  {
    id: 'DB-03',
    codename: 'OCEANUS',
    title: 'Power BI–Style Analytics Hub',
    subtitle: 'Enterprise Data Visualisation Engine',
    tagline:
      'A zero-build, client-side enterprise analytics dashboard that faithfully recreates the Microsoft Power BI experience in pure HTML without any compilation step. Parses and visualises over 8 MB of New Zealand annual enterprise survey CSV data directly in the browser via PapaParse and Chart.js, deployed instantly to any static host.',
    stack: ['Vanilla JS', 'Chart.js', 'PapaParse', 'Tailwind CDN', 'Phosphor Icons'],
    metrics: [
      { label: 'Dataset', value: '8MB+' },
      { label: 'Chart Types', value: '3' },
      { label: 'Build Steps', value: '0' },
    ],
    accent: '#2dd4bf',
    accentDim: 'rgba(45,212,191,0.08)',
    accentBorder: 'rgba(45,212,191,0.25)',
    accentRgb: '45,212,191',
    bgPattern: 'oceanus',
    category: 'Data Analytics',
    features: ['Zero-build architecture', 'CSV auto-parse', 'Power BI UI clone', 'Ocean Depths theme'],
    // 🔗 Replace with your deployed URL
    liveUrl: 'https://power-bi-dashboard-sable.vercel.app',
  },
];

/* ─── Launch Button ─── */
function LaunchButton({ url, accent, accentDim, accentBorder }: {
  url: string;
  accent: string;
  accentDim: string;
  accentBorder: string;
}) {
  const [pressed, setPressed] = useState(false);

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.15, ease: [0.25, 1, 0.5, 1] }}
      className="relative group/btn inline-flex flex-1 sm:flex-none justify-center items-center gap-3 px-6 py-3.5 sm:py-3 rounded-xl font-space-grotesk text-xs sm:text-sm font-bold uppercase tracking-widest overflow-hidden"
      style={{
        border: `1px solid ${accentBorder}`,
        color: accent,
        background: accentDim,
      }}
    >
      {/* Ripple fill on hover */}
      <motion.span
        className="absolute inset-0 rounded-xl"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        style={{ background: accentDim }}
        transition={{ duration: 0.2 }}
      />

      {/* Glow behind button */}
      <motion.span
        className="absolute inset-0 rounded-xl blur-md -z-10"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 0.6 }}
        style={{ background: accent }}
        transition={{ duration: 0.3 }}
      />

      <span className="relative z-10 flex items-center gap-2.5">
        {/* Pulsing dot */}
        <motion.span
          animate={pressed ? { scale: [1, 1.5, 1] } : { opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-2 h-2 rounded-full shrink-0"
          style={{ background: accent, boxShadow: `0 0 6px ${accent}` }}
        />

        Launch Dashboard

        {/* Arrow */}
        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="w-4 h-4 shrink-0"
          animate={{ x: 0 }}
          whileHover={{ x: 3 }}
          transition={{ duration: 0.2 }}
        >
          <path
            fillRule="evenodd"
            d="M5.22 14.78a.75.75 0 0 1 0-1.06L11.44 7.5H5.75a.75.75 0 0 1 0-1.5h7.5a.75.75 0 0 1 .75.75v7.5a.75.75 0 0 1-1.5 0V8.56l-6.22 6.22a.75.75 0 0 1-1.06 0Z"
            clipRule="evenodd"
          />
        </motion.svg>
      </span>
    </motion.a>
  );
}

/* ─── Individual Dashboard Card ─── */
interface CardProps {
  db: typeof dashboards[0];
  index: number;
}

function DashboardCard({ db, index }: CardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.9, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative rounded-2xl overflow-hidden border transition-all duration-500"
      style={{
        background: hovered
          ? `linear-gradient(135deg, #111827 0%, #0a0e1a 60%, ${db.accentDim} 100%)`
          : '#0d1124',
        borderColor: hovered ? db.accentBorder : 'rgba(114,117,133,0.12)',
        boxShadow: hovered
          ? `0 0 60px rgba(${db.accentRgb},0.08), 0 20px 60px rgba(0,0,0,0.5)`
          : 'none',
      }}
    >
      {/* Scanning line on hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            key="scan"
            initial={{ top: '0%', opacity: 0 }}
            animate={{ top: '100%', opacity: [0, 0.7, 0.7, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: 'linear' }}
            className="absolute left-0 right-0 h-[1px] z-30 pointer-events-none"
            style={{ background: db.accent, boxShadow: `0 0 12px ${db.accent}` }}
          />
        )}
      </AnimatePresence>

      {/* Background pattern – unique per dashboard */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
        {db.bgPattern === 'hope' && (
          <svg className="absolute right-0 bottom-0 w-64 h-64 opacity-[0.03]" viewBox="0 0 200 200">
            <defs>
              <pattern id="dots-hope" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.5" fill={db.accent} />
              </pattern>
            </defs>
            <rect width="200" height="200" fill="url(#dots-hope)" />
          </svg>
        )}
        {db.bgPattern === 'nexus' && (
          <svg className="absolute right-0 bottom-0 w-80 h-80 opacity-[0.04]" viewBox="0 0 300 300">
            {Array.from({ length: 8 }).map((_, i) => (
              <line
                key={i}
                x1={150} y1={150}
                x2={150 + Math.cos((i / 8) * Math.PI * 2) * 130}
                y2={150 + Math.sin((i / 8) * Math.PI * 2) * 130}
                stroke={db.accent} strokeWidth="0.8"
              />
            ))}
            <circle cx="150" cy="150" r="80" fill="none" stroke={db.accent} strokeWidth="0.8" />
            <circle cx="150" cy="150" r="40" fill="none" stroke={db.accent} strokeWidth="0.4" />
          </svg>
        )}
        {db.bgPattern === 'oceanus' && (
          <svg className="absolute right-0 bottom-0 w-72 h-72 opacity-[0.04]" viewBox="0 0 240 240">
            {Array.from({ length: 5 }).map((_, row) =>
              Array.from({ length: 8 }).map((_, col) => (
                <rect
                  key={`${row}-${col}`}
                  x={col * 30 + 5} y={row * 45 + 5}
                  width={22} height={row % 2 === 0 ? 25 + col * 3 : 15 + col * 4}
                  rx="2" fill={db.accent}
                />
              ))
            )}
          </svg>
        )}
      </div>

      <div className="relative z-10 p-6 sm:p-8 md:p-10">

        {/* Header row */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            {/* ID badge */}
            <div
              className="flex items-center justify-center w-12 h-12 rounded-xl border text-xs font-bold tracking-widest font-space-grotesk shrink-0"
              style={{ borderColor: db.accentBorder, color: db.accent, background: db.accentDim }}
            >
              {db.id}
            </div>
            <div>
              <span
                className="block text-[10px] font-bold uppercase tracking-[0.25em] font-inter mb-0.5"
                style={{ color: db.accent }}
              >
                {db.category} · {db.codename}
              </span>
              <h3 className="font-space-grotesk text-xl md:text-2xl font-bold text-white uppercase tracking-wide leading-tight">
                {db.title}
              </h3>
            </div>
          </div>

          {/* Live status pill */}
          <div
            className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full border mt-1"
            style={{ borderColor: db.accentBorder, background: db.accentDim }}
          >
            <motion.div
              animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full shrink-0"
              style={{ background: db.accent, boxShadow: `0 0 6px ${db.accent}` }}
            />
            <span
              className="text-[10px] font-inter font-bold uppercase tracking-widest"
              style={{ color: db.accent }}
            >
              Live
            </span>
          </div>
        </div>

        {/* Subtitle */}
        <p
          className="font-inter text-xs uppercase tracking-widest mb-4"
          style={{ color: db.accent, opacity: 0.7 }}
        >
          {db.subtitle}
        </p>

        {/* Description */}
        <p className="font-manrope text-[#a7aabc] text-sm leading-relaxed mb-8">
          {db.tagline}
        </p>

        {/* Metrics row */}
        <div className="flex flex-wrap gap-4 sm:gap-6 mb-8">
          {db.metrics.map((m) => (
            <div key={m.label}>
              <div
                className="font-space-grotesk text-2xl font-bold"
                style={{ color: db.accent }}
              >
                {m.value}
              </div>
              <div className="font-inter text-[10px] uppercase tracking-widest text-[#727585] mt-0.5">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Features list */}
        <div className="flex flex-wrap gap-2 mb-8">
          {db.features.map((feat) => (
            <span
              key={feat}
              className="px-3 py-1 rounded text-[#e2e4f7] font-inter text-[11px] tracking-widest uppercase border"
              style={{ borderColor: db.accentBorder, background: db.accentDim }}
            >
              {feat}
            </span>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t mb-6" style={{ borderColor: 'rgba(114,117,133,0.12)' }} />

        {/* Bottom row: tech stack + launch button */}
        <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center justify-between gap-6 sm:gap-4 mt-auto">
          <div className="flex flex-wrap gap-2">
            {db.stack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 bg-[#262b40]/60 border border-[#727585]/20 rounded text-[#727585] font-inter text-[10px] tracking-widest uppercase"
              >
                {tech}
              </span>
            ))}
          </div>

          <LaunchButton
            url={db.liveUrl}
            accent={db.accent}
            accentDim={db.accentDim}
            accentBorder={db.accentBorder}
          />
        </div>
      </div>

      {/* Hover glow edge */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        style={{
          background: `linear-gradient(120deg, transparent 60%, ${db.accentDim} 100%)`,
        }}
      />
    </motion.div>
  );
}

/* ─── Section ─── */
export default function Dashboards() {
  return (
    <section
      id="dashboards"
      className="relative py-28 bg-transparent z-10 border-t border-[#8ff5ff]/10"
    >
      {/* Subtle grid bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(114,117,133,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(114,117,133,0.02) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <SciFiReveal direction="up">
          <div className="mb-20">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-[#8ff5ff]" />
              <span className="font-inter text-[#8ff5ff] text-sm font-bold uppercase tracking-widest">
                System Output
              </span>
            </div>
            <h2 className="font-space-grotesk text-4xl md:text-5xl font-bold text-white uppercase tracking-tight mb-4">
              <span className="glitch-wrapper" data-text="DASHBOARD SUITE">
                <span className="glitch-text">
                  Dashboard{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8ff5ff] to-[#00eefc]">
                    Suite
                  </span>
                </span>
              </span>
            </h2>
            <p className="font-manrope text-[#727585] text-base max-w-2xl leading-relaxed">
              A collection of production-grade analytics interfaces — each engineered with a distinct
              design language, purpose-built data architecture, and rich interactive visualisations.
            </p>
          </div>
        </SciFiReveal>

        {/* Cards grid */}
        <div className="space-y-8">
          {dashboards.map((db, i) => (
            <DashboardCard key={db.id} db={db} index={i} />
          ))}
        </div>

        {/* Bottom decorative line */}
        <SciFiReveal direction="up" delay={0.3}>
          <div className="mt-20 flex items-center gap-6">
            <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-[#8ff5ff]/20 to-transparent" />
            <span className="font-inter text-[#727585] text-[10px] uppercase tracking-[0.3em]">
              End of Dashboard Log
            </span>
            <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-[#8ff5ff]/20 to-transparent" />
          </div>
        </SciFiReveal>
      </div>
    </section>
  );
}
