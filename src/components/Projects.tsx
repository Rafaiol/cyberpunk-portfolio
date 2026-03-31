import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import SciFiReveal from './SciFiReveal';

/* ─────────────────────────────────────────────────────────────
   Real project data — sourced from README files
   🔗 Add your live URLs to the `liveUrl` field when ready
   ───────────────────────────────────────────────────────────── */
const projects = [
  {
    id: 'PRJ-01',
    title: 'Fleet Management System',
    subtitle: 'Enterprise Operations Intelligence',
    category: 'Full-Stack · MERN',
    description:
      'A premium, production-grade fleet management platform engineered for real-time vehicle tracking, automated maintenance scheduling, and comprehensive parts inventory control. Features a tri-role security model (Admin, Technician, User), JWT authentication with refresh tokens, and professional PDF/XLSX report generation — all delivered in three languages (EN/FR/AR) with full RTL support.',
    highlights: [
      'Real-time vehicle status tracking',
      'Automated maintenance scheduling',
      'Dual-format inventory (parts & liquids)',
      'PDF/XLSX professional reports',
      'Full i18n: EN · FR · AR (RTL)',
      'Activity auditing with Undo',
    ],
    stack: ['React 18', 'Node.js', 'MongoDB', 'Redux Toolkit', 'JWT', 'Recharts', 'jsPDF', 'Puppeteer'],
    stats: [
      { label: 'Languages', value: '3' },
      { label: 'API Routes', value: '20+' },
      { label: 'User Roles', value: '3' },
    ],
    accent: '#f97316',        // orange
    accentDim: 'rgba(249,115,22,0.07)',
    accentBorder: 'rgba(249,115,22,0.3)',
    accentRgb: '249,115,22',
    liveUrl: '#',             // 🔗 replace with live URL
    githubUrl: 'https://github.com/Rafaiol/Fleet-Management-App',
    featured: true,
  },
  {
    id: 'PRJ-02',
    title: 'Velo Vibe — 3D Bike Shop',
    subtitle: 'Immersive E-Commerce Experience',
    category: 'E-Commerce · 3D',
    description:
      'A cutting-edge e-commerce platform for high-end bicycles featuring a custom-built Three.js interactive 3D viewer with 360° rotation, real-time frame colour customisation, and contact shadows. Combines React 19, React Three Fiber, Zustand cart state, Framer Motion entrance animations, and Tailwind CSS 4 dark-navy & orange palette into a premium shopping experience.',
    highlights: [
      '360° interactive 3D bike viewer',
      'Real-time frame colour swaps',
      'Zustand persistent cart',
      'Category-based product filters',
      'Framer Motion scroll reveals',
      'Mobile-first responsive layout',
    ],
    stack: ['React 19', 'Three.js', 'React Three Fiber', 'Zustand', 'Framer Motion', 'Tailwind CSS 4', 'Radix UI'],
    stats: [
      { label: 'Bike Models', value: '4' },
      { label: 'Animations', value: '12+' },
      { label: '3D Assets', value: 'GLB' },
    ],
    accent: '#22d3ee',        // cyan
    accentDim: 'rgba(34,211,238,0.07)',
    accentBorder: 'rgba(34,211,238,0.3)',
    accentRgb: '34,211,238',
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
  {
    id: 'PRJ-03',
    title: 'Hospital Manager (HMS)',
    subtitle: 'Healthcare Operations Platform',
    category: 'Full-Stack · PERN',
    description:
      'A modern, full-stack hospital management system built on the PERN stack (PostgreSQL, Express, React, Node.js). Manages patient intake, doctor scheduling, appointment conflict resolution, room & bed occupancy, and automated invoice generation — all secured via JWT with a four-role RBAC model and documented through a full Swagger/OpenAPI 3.0 spec.',
    highlights: [
      'Conflict-free appointment calendar',
      'Real-time bed occupancy tracking',
      'Automated billing & invoicing',
      'Four-role RBAC (Admin/Doctor/Nurse/Reception)',
      'Swagger / OpenAPI 3.0 docs',
      'TanStack Table for data grids',
    ],
    stack: ['React 19', 'PostgreSQL', 'Express.js', 'Redux Toolkit', 'Recharts', 'TanStack Table', 'jsPDF', 'Zod'],
    stats: [
      { label: 'User Roles', value: '4' },
      { label: 'Modules', value: '8' },
      { label: 'API Docs', value: 'OAS3' },
    ],
    accent: '#a78bfa',        // violet
    accentDim: 'rgba(167,139,250,0.07)',
    accentBorder: 'rgba(167,139,250,0.3)',
    accentRgb: '167,139,250',
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
  {
    id: 'PRJ-04',
    title: 'Carnet Algeria',
    subtitle: 'Algerian Premium Notebooks Store',
    category: 'E-Commerce · MERN',
    description:
      'A full-stack e-commerce solution purpose-built for the Algerian market, selling premium notebooks nationally. Implements dynamic delivery pricing across all 58 Algerian wilayas and their baladiyas, automated admin email notifications via Nodemailer, a complete order lifecycle (pending → shipped → delivered), and a rich admin dashboard for managing orders and tracking revenue.',
    highlights: [
      'All 58 wilayas + baladiya coverage',
      'Dynamic delivery price engine',
      'Admin order management dashboard',
      'Nodemailer order notifications',
      'Stock auto-decrement on order',
      'Shadcn/UI + Tailwind CSS frontend',
    ],
    stack: ['React 18', 'Node.js', 'MongoDB', 'Express.js', 'Nodemailer', 'Tailwind CSS', 'Shadcn/UI'],
    stats: [
      { label: 'Wilayas', value: '58' },
      { label: 'Categories', value: '5' },
      { label: 'Order States', value: '5' },
    ],
    accent: '#34d399',        // emerald
    accentDim: 'rgba(52,211,153,0.07)',
    accentBorder: 'rgba(52,211,153,0.3)',
    accentRgb: '52,211,153',
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
];

/* ─── Shared types ─── */
type Project = typeof projects[0];

/* ─── Live / GitHub Link button ─── */
function ActionLink({
  href,
  accent,
  accentDim,
  accentBorder,
  label,
  icon,
}: {
  href: string;
  accent: string;
  accentDim: string;
  accentBorder: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.15, ease: [0.25, 1, 0.5, 1] }}
      className="group/link relative inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-space-grotesk text-xs font-bold uppercase tracking-widest overflow-hidden"
      style={{ border: `1px solid ${accentBorder}`, color: accent, background: accentDim }}
    >
      <motion.span
        className="absolute inset-0 rounded-lg"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        style={{ background: accentDim }}
        transition={{ duration: 0.2 }}
      />
      <motion.span
        className="absolute inset-0 rounded-lg blur-md -z-10"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 0.5 }}
        style={{ background: accent }}
        transition={{ duration: 0.3 }}
      />
      <span className="relative z-10 flex items-center gap-2">
        {icon}
        {label}
      </span>
    </motion.a>
  );
}

/* ─── Featured (large) project card ─── */
function FeaturedCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 70 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1.0, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="group relative rounded-2xl border overflow-hidden transition-all duration-500"
      style={{
        borderColor: project.accentBorder,
        background: `linear-gradient(135deg, #0d1124 0%, #111827 100%)`,
      }}
    >
      {/* Top accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px]"
        style={{ background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)` }}
      />

      {/* Corner decoration */}
      <div
        className="absolute top-0 left-0 w-24 h-24 pointer-events-none"
        style={{
          background: `radial-gradient(circle at top left, ${project.accentDim} 0%, transparent 70%)`,
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-40 h-40 pointer-events-none"
        style={{
          background: `radial-gradient(circle at bottom right, ${project.accentDim} 0%, transparent 70%)`,
        }}
      />

      <div className="relative z-10 p-8 md:p-10 grid md:grid-cols-5 gap-8 md:gap-12">

        {/* Left column: identity + description */}
        <div className="md:col-span-3 flex flex-col">
          {/* ID + category */}
          <div className="flex items-center gap-3 mb-5">
            <div
              className="flex items-center justify-center w-11 h-11 rounded-xl border font-space-grotesk text-xs font-bold tracking-widest shrink-0"
              style={{ borderColor: project.accentBorder, color: project.accent, background: project.accentDim }}
            >
              {project.id}
            </div>
            <div>
              <span
                className="block font-inter text-[10px] uppercase tracking-[0.25em] font-bold mb-0.5"
                style={{ color: project.accent }}
              >
                {project.category}
              </span>
              <div className="flex items-center gap-2">
                <motion.div
                  animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: project.accent }}
                />
                <span className="font-inter text-[10px] uppercase tracking-widest text-[#727585]">Featured Project</span>
              </div>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-space-grotesk text-2xl md:text-3xl font-bold text-white uppercase tracking-tight mb-1 leading-tight">
            {project.title}
          </h3>
          <p
            className="font-inter text-xs uppercase tracking-widest mb-5"
            style={{ color: project.accent, opacity: 0.75 }}
          >
            {project.subtitle}
          </p>

          {/* Description */}
          <p className="font-manrope text-[#a7aabc] text-sm leading-relaxed mb-7 flex-1">
            {project.description}
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-3">
            <ActionLink
              href={project.liveUrl}
              accent={project.accent}
              accentDim={project.accentDim}
              accentBorder={project.accentBorder}
              label="View Live"
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
                  <path d="M10 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
                  <path fillRule="evenodd" d="M.664 10.59a1.651 1.651 0 0 1 0-1.186A10.004 10.004 0 0 1 10 3c4.257 0 7.893 2.66 9.336 6.41.147.381.146.804 0 1.186A10.004 10.004 0 0 1 10 17c-4.257 0-7.893-2.66-9.336-6.41ZM14 10a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" clipRule="evenodd" />
                </svg>
              }
            />
            <ActionLink
              href={project.githubUrl}
              accent="#727585"
              accentDim="rgba(114,117,133,0.07)"
              accentBorder="rgba(114,117,133,0.25)"
              label="Source Code"
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.303 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
              }
            />
          </div>
        </div>

        {/* Right column: stats + highlights + stack */}
        <div className="md:col-span-2 flex flex-col gap-6">
          {/* Stats */}
          <div
            className="grid grid-cols-3 gap-px rounded-xl overflow-hidden border"
            style={{ borderColor: project.accentBorder }}
          >
            {project.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center py-4 px-2 text-center"
                style={{ background: project.accentDim }}
              >
                <span
                  className="font-space-grotesk text-2xl font-bold"
                  style={{ color: project.accent }}
                >
                  {stat.value}
                </span>
                <span className="font-inter text-[9px] uppercase tracking-widest text-[#727585] mt-0.5">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Highlights */}
          <div>
            <p
              className="font-inter text-[10px] uppercase tracking-widest mb-3 font-bold"
              style={{ color: project.accent, opacity: 0.7 }}
            >
              Key Capabilities
            </p>
            <ul className="space-y-2">
              {project.highlights.map((h, i) => (
                <motion.li
                  key={h}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-start gap-2.5 font-manrope text-xs text-[#a7aabc] leading-relaxed"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"
                    fill="currentColor" className="w-3.5 h-3.5 shrink-0 mt-0.5"
                    style={{ color: project.accent }}
                  >
                    <path fillRule="evenodd" d="M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z" clipRule="evenodd" />
                  </svg>
                  {h}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Stack */}
          <div>
            <div className="border-t mb-4" style={{ borderColor: 'rgba(114,117,133,0.12)' }} />
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 bg-[#1a1f30]/70 border border-[#727585]/20 rounded font-inter text-[10px] tracking-widest uppercase text-[#727585]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Compact project card (grid items) ─── */
function CompactCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.85, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative rounded-2xl border transition-all duration-500 overflow-hidden flex flex-col"
      style={{
        borderColor: hovered ? project.accentBorder : 'rgba(114,117,133,0.12)',
        background: hovered
          ? `linear-gradient(135deg, #111827 0%, #0a0e1a 70%, ${project.accentDim} 100%)`
          : '#0d1124',
        boxShadow: hovered
          ? `0 0 40px rgba(${project.accentRgb},0.08), 0 16px 40px rgba(0,0,0,0.5)`
          : 'none',
      }}
    >
      {/* Top accent bar */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[2px]"
        animate={{ opacity: hovered ? 1 : 0.3 }}
        transition={{ duration: 0.4 }}
        style={{ background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)` }}
      />

      {/* Scanning line on hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            key="scan"
            initial={{ top: '0%', opacity: 0 }}
            animate={{ top: '100%', opacity: [0, 0.6, 0.6, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: 'linear' }}
            className="absolute left-0 right-0 h-[1px] z-30 pointer-events-none"
            style={{ background: project.accent, boxShadow: `0 0 8px ${project.accent}` }}
          />
        )}
      </AnimatePresence>

      <div className="relative z-10 p-7 flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3">
            <div
              className="flex items-center justify-center w-10 h-10 rounded-xl border font-space-grotesk text-[10px] font-bold tracking-wider shrink-0"
              style={{ borderColor: project.accentBorder, color: project.accent, background: project.accentDim }}
            >
              {project.id}
            </div>
            <div>
              <span
                className="block font-inter text-[9px] uppercase tracking-[0.2em] font-bold"
                style={{ color: project.accent }}
              >
                {project.category}
              </span>
            </div>
          </div>
          <motion.div
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-2 h-2 rounded-full mt-1 shrink-0"
            style={{ background: project.accent }}
          />
        </div>

        {/* Title + subtitle */}
        <h3
          className="font-space-grotesk text-lg font-bold text-white uppercase tracking-wide leading-tight mb-1 transition-colors duration-300"
          style={{ color: hovered ? 'white' : 'white' }}
        >
          {project.title}
        </h3>
        <p
          className="font-inter text-[10px] uppercase tracking-widest mb-4"
          style={{ color: project.accent, opacity: 0.7 }}
        >
          {project.subtitle}
        </p>

        {/* Description */}
        <p className="font-manrope text-[#a7aabc] text-xs leading-relaxed mb-6 flex-1">
          {project.description.substring(0, 220)}…
        </p>

        {/* Stats row */}
        <div className="flex gap-5 mb-5">
          {project.stats.map((s) => (
            <div key={s.label}>
              <div className="font-space-grotesk text-lg font-bold" style={{ color: project.accent }}>
                {s.value}
              </div>
              <div className="font-inter text-[9px] uppercase tracking-widest text-[#727585]">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Divider + stack */}
        <div className="border-t mb-4" style={{ borderColor: 'rgba(114,117,133,0.12)' }} />
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.stack.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 bg-[#1a1f30]/70 border border-[#727585]/20 rounded font-inter text-[9px] tracking-widest uppercase text-[#727585]"
            >
              {tech}
            </span>
          ))}
          {project.stack.length > 5 && (
            <span className="px-2 py-0.5 font-inter text-[9px] tracking-widest uppercase text-[#727585]">
              +{project.stack.length - 5} more
            </span>
          )}
        </div>

        {/* Links */}
        <div className="flex gap-2">
          <ActionLink
            href={project.liveUrl}
            accent={project.accent}
            accentDim={project.accentDim}
            accentBorder={project.accentBorder}
            label="View Live"
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3">
                <path d="M10 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
                <path fillRule="evenodd" d="M.664 10.59a1.651 1.651 0 0 1 0-1.186A10.004 10.004 0 0 1 10 3c4.257 0 7.893 2.66 9.336 6.41.147.381.146.804 0 1.186A10.004 10.004 0 0 1 10 17c-4.257 0-7.893-2.66-9.336-6.41ZM14 10a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" clipRule="evenodd" />
              </svg>
            }
          />
          <ActionLink
            href={project.githubUrl}
            accent="#727585"
            accentDim="rgba(114,117,133,0.07)"
            accentBorder="rgba(114,117,133,0.25)"
            label="GitHub"
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.303 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
            }
          />
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Section ─── */
const Projects = () => {
  const featured = projects.filter((p) => p.featured);
  const grid = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative py-28 bg-transparent z-10 border-t border-[#8ff5ff]/10">
      {/* Grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(114,117,133,0.02) 1px, transparent 1px), linear-gradient(90deg,rgba(114,117,133,0.02) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section header */}
        <SciFiReveal direction="up">
          <div className="mb-20">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-[#d575ff]" />
              <span className="font-inter text-[#d575ff] text-sm font-bold uppercase tracking-widest">
                Database
              </span>
            </div>
            <h2 className="font-space-grotesk text-4xl md:text-5xl font-bold text-white uppercase tracking-tight mb-4">
              <span className="glitch-wrapper" data-text="FEATURED PROJECTS">
                <span className="glitch-text">
                  Featured{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d575ff] to-[#ff51fa]">
                    Projects
                  </span>
                </span>
              </span>
            </h2>
            <p className="font-manrope text-[#727585] text-base max-w-2xl leading-relaxed">
              Production-grade applications spanning fleet operations, healthcare, e-commerce, and 3D
              visualisation — each engineered with a full tech stack and shipped to the web.
            </p>
          </div>
        </SciFiReveal>

        {/* Featured large card */}
        <div className="mb-8 space-y-8">
          {featured.map((p, i) => (
            <FeaturedCard key={p.id} project={p} index={i} />
          ))}
        </div>

        {/* Compact grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {grid.map((p, i) => (
            <CompactCard key={p.id} project={p} index={i} />
          ))}
        </div>

        {/* Bottom rule */}
        <SciFiReveal direction="up" delay={0.3}>
          <div className="mt-20 flex items-center gap-6">
            <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-[#d575ff]/20 to-transparent" />
            <span className="font-inter text-[#727585] text-[10px] uppercase tracking-[0.3em]">
              End of Project Log
            </span>
            <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-[#d575ff]/20 to-transparent" />
          </div>
        </SciFiReveal>
      </div>
    </section>
  );
};

export default Projects;
