import React from 'react';
import { motion } from 'framer-motion';
import SciFiReveal from './SciFiReveal';
import { useIdleGlitch } from '../hooks/useIdleGlitch';

/* ─── Typing effect for rotating specialties ─── */
const ROLES = [
  'Full-Stack Developer',
  'React Architect',
  'MERN Stack Engineer',
  'PERN Stack Engineer',
  'UI / UX Builder',
  '3D Web Experience Dev',
];

function RoleTyper() {
  const [roleIdx, setRoleIdx] = React.useState(0);
  const [displayed, setDisplayed] = React.useState('');
  const [phase, setPhase] = React.useState<'type' | 'hold' | 'erase'>('type');

  React.useEffect(() => {
    const target = ROLES[roleIdx];

    if (phase === 'type') {
      if (displayed.length < target.length) {
        const t = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 55);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setPhase('hold'), 1800);
        return () => clearTimeout(t);
      }
    }
    if (phase === 'hold') {
      const t = setTimeout(() => setPhase('erase'), 400);
      return () => clearTimeout(t);
    }
    if (phase === 'erase') {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30);
        return () => clearTimeout(t);
      } else {
        setRoleIdx((i) => (i + 1) % ROLES.length);
        setPhase('type');
      }
    }
  }, [displayed, phase, roleIdx]);

  return (
    <span className="font-space-grotesk font-bold text-[#8ff5ff] tracking-widest">
      {displayed}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
        className="inline-block ml-0.5 w-[2px] h-[1em] bg-[#8ff5ff] align-middle"
      />
    </span>
  );
}

/* ─── Project mini-chip ─── */
const PROJECT_CHIPS = [
  { label: 'Fleet Management', accent: '#f97316', dot: true },
  { label: 'Hospital Manager', accent: '#a78bfa', dot: true },
  { label: 'Velo Vibe 3D Shop', accent: '#22d3ee', dot: true },
  { label: 'Carnet Algeria', accent: '#34d399', dot: true },
  { label: 'Hope HR Dashboard', accent: '#C4F042', dot: false },
  { label: 'Financial & Crypto', accent: '#818cf8', dot: false },
  { label: 'Power BI Analytics', accent: '#2dd4bf', dot: false },
];

/* ─── Stat item for right panel ─── */
function StatCard({
  label,
  value,
  accent,
  borderAccent,
  delay,
  glitchRef,
}: {
  label: string;
  value: string;
  accent: string;
  borderAccent: string;
  delay: number;
  glitchRef: React.RefObject<HTMLSpanElement>;
}) {
  return (
    <SciFiReveal direction="right" delay={delay} width="w-full">
      <div
        className="p-5 rounded-xl bg-[#141929]/70 backdrop-blur-xl border shadow-[0_20px_40px_rgba(0,0,0,0.6)]
                   flex items-center justify-between group transition-all duration-300"
        style={{
          borderColor: `${borderAccent}1a`,
        }}
        onMouseEnter={(e) => (e.currentTarget.style.borderColor = `${borderAccent}80`)}
        onMouseLeave={(e) => (e.currentTarget.style.borderColor = `${borderAccent}1a`)}
      >
        <span className="font-inter text-[#727585] uppercase text-xs tracking-widest">{label}</span>
        <span
          ref={glitchRef}
          data-text={value}
          className="font-space-grotesk text-sm tracking-wider font-bold"
          style={{ color: accent }}
        >
          {value}
        </span>
      </div>
    </SciFiReveal>
  );
}

/* ─── Hero Component ─── */
const Hero = () => {
  const nameRef     = useIdleGlitch(3000, 9000);
  const statusRef   = useIdleGlitch(5000, 15000);
  const descRef     = useIdleGlitch(5000, 15000);
  const locationRef = useIdleGlitch(5000, 15000);
  const stackRef    = useIdleGlitch(5000, 15000);
  const projectsRef = useIdleGlitch(5000, 15000);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">

      {/* Background ambient glows */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#8ff5ff]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#ff51fa]/10 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(143,245,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(143,245,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start justify-between w-full gap-8 lg:gap-12 pb-16 lg:pb-0">

        {/* ── Left Panel: Intro ── */}
        <div className="w-full lg:w-[58%] p-6 sm:p-8 rounded-2xl bg-[#141929]/70 backdrop-blur-xl border border-[#8ff5ff]/10 shadow-[0_20px_40px_rgba(0,0,0,0.6)] group relative overflow-hidden">

          {/* Hover sweep glow */}
          <div className="absolute top-0 right-0 w-32 h-full bg-[#8ff5ff]/5 blur-2xl transform translate-x-full group-hover:translate-x-0 transition-transform duration-1000 pointer-events-none" />

          {/* Status line */}
          <SciFiReveal direction="up" delay={0.2} width="w-full">
            <p
              ref={statusRef as React.RefObject<HTMLParagraphElement>}
              data-text="System Online // Status: Building"
              className="font-inter text-[#8ff5ff] mb-4 text-sm font-bold uppercase tracking-widest"
            >
              System Online // Status: Building
            </p>
          </SciFiReveal>

          {/* Name */}
          <SciFiReveal direction="left" delay={0.55} width="w-full">
            <h1
              ref={nameRef as React.RefObject<HTMLHeadingElement>}
              data-text="Anis Bensenouci"
              className="font-space-grotesk text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-3 uppercase leading-tight tracking-tight"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8ff5ff] to-[#00eefc]">
                Anis Bensenouci
              </span>
            </h1>
          </SciFiReveal>

          {/* Rotating role typer */}
          <SciFiReveal direction="up" delay={0.75} width="w-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-[1px] w-8 bg-[#8ff5ff]/40" />
              <RoleTyper />
            </div>
          </SciFiReveal>

          {/* Bio tagline */}
          <SciFiReveal direction="up" delay={1.0} width="w-full">
            <p
              ref={descRef as React.RefObject<HTMLParagraphElement>}
              data-text="Building production-grade full-stack applications."
              className="font-manrope text-[#a7aabc] text-base md:text-lg mb-8 leading-relaxed relative z-10 max-w-xl"
            >
              I build <span className="text-white font-semibold">production-grade full-stack applications</span> — from enterprise fleet systems and healthcare platforms to immersive 3D e-commerce and real-time analytics dashboards. All shipped, all documented.
            </p>
          </SciFiReveal>

          {/* CTA buttons */}
          <SciFiReveal direction="up" delay={1.3} width="w-full">
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 relative z-10 mb-8 w-full">
              <a
                href="#projects"
                className="flex-1 sm:flex-none text-center px-7 py-3.5 sm:py-4 bg-gradient-to-br from-[#8ff5ff] to-[#00deec] text-[#0a0e1a] font-space-grotesk font-bold uppercase tracking-widest text-sm rounded hover:shadow-[0_0_24px_rgba(143,245,255,0.5)] transition-all duration-300"
              >
                <span className="glitch-wrapper glitch-dark" data-text="VIEW DATABASE">
                  <span className="glitch-text">View Database</span>
                </span>
              </a>
              <a
                href="#contact"
                className="flex-1 sm:flex-none text-center px-7 py-3.5 sm:py-4 border border-[#727585]/30 text-[#e2e4f7] font-space-grotesk font-bold uppercase tracking-widest text-sm rounded hover:bg-[#8ff5ff]/10 hover:border-[#8ff5ff]/50 transition-all duration-300"
              >
                <span className="glitch-wrapper" data-text="INITIALIZE CONTACT">
                  <span className="glitch-text">Initialize Contact</span>
                </span>
              </a>
            </div>
          </SciFiReveal>

          {/* Project chips strip */}
          <SciFiReveal direction="up" delay={1.55} width="w-full">
            <div>
              <p className="font-inter text-[10px] uppercase tracking-[0.25em] text-[#727585] mb-3">
                Shipped Projects
              </p>
              <div className="flex flex-wrap gap-2">
                {PROJECT_CHIPS.map((chip, i) => (
                  <motion.span
                    key={chip.label}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 1.7 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border font-inter text-[10px] uppercase tracking-wider"
                    style={{
                      borderColor: `${chip.accent}30`,
                      background: `${chip.accent}08`,
                      color: chip.accent,
                    }}
                  >
                    {chip.dot && (
                      <motion.span
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ background: chip.accent }}
                      />
                    )}
                    {chip.label}
                  </motion.span>
                ))}
              </div>
            </div>
          </SciFiReveal>
        </div>

        {/* ── Right Panel: Stats ── */}
        <div className="w-full lg:w-[38%] mt-8 lg:mt-0 space-y-4">

          <StatCard
            label="Based In"
            value="Algeria 🇩🇿"
            accent="#8ff5ff"
            borderAccent="#8ff5ff"
            delay={1.7}
            glitchRef={locationRef as React.RefObject<HTMLSpanElement>}
          />

          <StatCard
            label="Primary Stack"
            value="MERN / PERN"
            accent="#00eefc"
            borderAccent="#d575ff"
            delay={1.9}
            glitchRef={stackRef as React.RefObject<HTMLSpanElement>}
          />

          <StatCard
            label="Live Projects"
            value="7 DEPLOYED"
            accent="#ff51fa"
            borderAccent="#ff51fa"
            delay={2.1}
            glitchRef={projectsRef as React.RefObject<HTMLSpanElement>}
          />

          {/* Domain expertise box */}
          <SciFiReveal direction="right" delay={2.3} width="w-full">
            <div className="p-5 rounded-xl bg-[#141929]/70 backdrop-blur-xl border border-[#8ff5ff]/10 shadow-[0_20px_40px_rgba(0,0,0,0.6)]">
              <p className="font-inter text-[10px] uppercase tracking-[0.25em] text-[#727585] mb-4">
                Domain Expertise
              </p>
              <div className="space-y-2.5">
                {[
                  { domain: 'Fleet & Ops Systems', color: '#f97316' },
                  { domain: 'Healthcare Platforms', color: '#a78bfa' },
                  { domain: 'E-Commerce & 3D Web', color: '#22d3ee' },
                  { domain: 'Analytics Dashboards', color: '#34d399' },
                ].map((item) => (
                  <div key={item.domain} className="flex items-center gap-3">
                    <motion.div
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 2.5, repeat: Infinity }}
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ background: item.color, boxShadow: `0 0 6px ${item.color}` }}
                    />
                    <span className="font-manrope text-xs text-[#a7aabc]">{item.domain}</span>
                  </div>
                ))}
              </div>
            </div>
          </SciFiReveal>

          {/* Social links */}
          <SciFiReveal direction="right" delay={2.5} width="w-full">
            <div className="flex gap-3">
              <a
                href="https://github.com/Rafaiol"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 p-3.5 rounded-xl bg-[#141929]/70 backdrop-blur-xl border border-[#727585]/15 text-[#727585] hover:text-white hover:border-[#8ff5ff]/30 transition-all duration-300 font-inter text-xs uppercase tracking-widest"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.303 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </a>
              <a
                href="mailto:contact@anisbensenouci.dev"
                className="flex-1 flex items-center justify-center gap-2 p-3.5 rounded-xl bg-[#141929]/70 backdrop-blur-xl border border-[#727585]/15 text-[#727585] hover:text-white hover:border-[#ff51fa]/30 transition-all duration-300 font-inter text-xs uppercase tracking-widest"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                  <path d="M3 4a2 2 0 0 0-2 2v1.161l8.441 4.221a1.25 1.25 0 0 0 1.118 0L19 7.162V6a2 2 0 0 0-2-2H3Z" />
                  <path d="m19 8.839-7.77 3.885a2.75 2.75 0 0 1-2.46 0L1 8.839V14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.839Z" />
                </svg>
                Email
              </a>
            </div>
          </SciFiReveal>
        </div>
      </div>
    </section>
  );
};

export default Hero;
