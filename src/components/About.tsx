import React from 'react';
import { motion, useInView } from 'framer-motion';
import SciFiReveal from './SciFiReveal';
import { useIdleGlitch } from '../hooks/useIdleGlitch';

/* ─── Real tech stack — derived from all 7 shipped projects ─── */
const STACK = {
  Frontend: [
    { name: 'React', level: 95 },
    { name: 'TypeScript', level: 90 },
    { name: 'Tailwind CSS', level: 92 },
    { name: 'Framer Motion', level: 88 },
    { name: 'Three.js / R3F', level: 75 },
    { name: 'Redux Toolkit', level: 85 },
    { name: 'Zustand', level: 80 },
    { name: 'Radix UI / Shadcn', level: 82 },
    { name: 'React Hook Form', level: 85 },
    { name: 'Recharts & Chart.js', level: 83 },
  ],
  Backend: [
    { name: 'Node.js / Express', level: 90 },
    { name: 'MongoDB & Mongoose', level: 88 },
    { name: 'PostgreSQL', level: 80 },
    { name: 'JWT & Auth', level: 87 },
    { name: 'REST API Design', level: 90 },
    { name: 'Swagger / OpenAPI', level: 75 },
    { name: 'Nodemailer', level: 78 },
    { name: 'Puppeteer', level: 72 },
  ],
  Tools: [
    { name: 'Vite', level: 90 },
    { name: 'Git & GitHub', level: 88 },
    { name: 'jsPDF / XLSX', level: 80 },
    { name: 'i18next (EN/FR/AR)', level: 82 },
    { name: 'React Query', level: 78 },
    { name: 'TanStack Table', level: 75 },
    { name: 'PapaParse', level: 72 },
    { name: 'Zod', level: 84 },
  ],
};



const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

/* ─── Skill bar ─── */
function SkillBar({ name, level, accent, delay }: { name: string; level: number; accent: string; delay: number }) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <div ref={ref} className="group">
      <div className="flex justify-between items-center mb-1">
        <span className="font-inter text-[11px] uppercase tracking-widest text-[#a7aabc] group-hover:text-white transition-colors duration-200">
          {name}
        </span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: delay + 0.4, duration: 0.4 }}
          className="font-space-grotesk text-[10px] font-bold"
          style={{ color: accent }}
        >
          {level}%
        </motion.span>
      </div>
      <div className="h-[3px] rounded-full bg-[#1a1f30] overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : {}}
          transition={{ duration: 0.9, delay, ease: EXPO_OUT }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${accent}80, ${accent})` }}
        />
      </div>
    </div>
  );
}



/* ─── Stack category ─── */
const CATEGORY_ACCENTS: Record<string, string> = {
  Frontend: '#8ff5ff',
  Backend: '#ff51fa',
  Tools: '#d575ff',
};

/* ─── Main About Component ─── */
const About = () => {
  const titleRef      = useIdleGlitch(5000, 15000);
  const taglineRef    = useIdleGlitch(5000, 15000);
  const bio1Ref       = useIdleGlitch(5000, 15000);
  const bio2Ref       = useIdleGlitch(5000, 15000);
  const card1TitleRef = useIdleGlitch(5000, 15000);
  const card2TitleRef = useIdleGlitch(5000, 15000);
  const card3TitleRef = useIdleGlitch(5000, 15000);

  const [activeCategory, setActiveCategory] = React.useState<'Frontend' | 'Backend' | 'Tools'>('Frontend');

  return (
    <section id="about" className="relative py-28 bg-transparent z-10 border-t border-[#8ff5ff]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section header ── */}
        <SciFiReveal direction="up">
          <div className="mb-20">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-[#ff51fa]" />
              <span
                ref={taglineRef as React.RefObject<HTMLSpanElement>}
                data-text="Data Record 01"
                className="font-inter text-[#ff51fa] text-sm font-bold uppercase tracking-widest"
              >
                Data Record 01
              </span>
            </div>
            <h2
              ref={titleRef as React.RefObject<HTMLHeadingElement>}
              data-text="ABOUT ENTITY"
              className="font-space-grotesk text-4xl md:text-5xl font-bold text-white uppercase tracking-tight mb-4"
            >
              <span className="glitch-wrapper" data-text="ABOUT ENTITY">
                <span className="glitch-text">
                  About{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff51fa] to-[#d575ff]">
                    Entity
                  </span>
                </span>
              </span>
            </h2>
            <p className="font-manrope text-[#727585] text-base max-w-2xl leading-relaxed">
              A full-stack developer from Algeria building serious, production-ready applications across enterprise operations, healthcare, e-commerce, and data analytics.
            </p>
          </div>
        </SciFiReveal>

        {/* ── Bio + Core Cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">

          {/* Bio text */}
          <SciFiReveal direction="left" delay={0.2} width="w-full">
            <div className="p-8 h-full rounded-2xl bg-[#141929]/50 backdrop-blur-md border border-[#727585]/20 shadow-lg relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff51fa]/5 rounded-bl-[100px] transition-transform group-hover:scale-110" />

              <p
                ref={bio1Ref as React.RefObject<HTMLParagraphElement>}
                data-text="Full-stack developer with MERN and PERN stack experience."
                className="font-manrope text-[#a7aabc] text-base mb-5 leading-relaxed relative z-10"
              >
                I'm a <span className="text-white font-semibold">full-stack developer</span> with deep experience in both the MERN and PERN stacks, having shipped 7 production-grade applications covering fleet management, hospital systems, e-commerce platforms, and analytics dashboards.
              </p>

              <p
                ref={bio2Ref as React.RefObject<HTMLParagraphElement>}
                data-text="Focus on architecture, clean APIs, and beautiful interfaces."
                className="font-manrope text-[#a7aabc] text-base leading-relaxed relative z-10"
              >
                My focus is on clean architecture, well-documented REST APIs, and interfaces that feel alive — using Framer Motion, Three.js, and precision CSS to push beyond generic templates into genuinely memorable experiences.
              </p>

              {/* Quick facts */}
              <div className="mt-6 pt-6 border-t border-[#727585]/15 grid grid-cols-3 gap-4 relative z-10">
                {[
                  { val: '7', label: 'Shipped Apps' },
                  { val: '3', label: 'Languages (i18n)' },
                  { val: '2', label: 'DB Engines' },
                ].map((f) => (
                  <div key={f.label} className="text-center">
                    <div className="font-space-grotesk text-2xl font-bold text-[#ff51fa]">{f.val}</div>
                    <div className="font-inter text-[9px] uppercase tracking-widest text-[#727585] mt-0.5">{f.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </SciFiReveal>

          {/* Core directive cards */}
          <SciFiReveal direction="right" delay={0.4} width="w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-full">

              <div className="p-6 rounded-2xl bg-gradient-to-br from-[#1a1f30] to-[#0f1321] border border-[#8ff5ff]/10 hover:border-[#8ff5ff]/40 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-[#8ff5ff]/10 border border-[#8ff5ff]/20 flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-[#8ff5ff]">
                    <path fillRule="evenodd" d="M6.28 5.22a.75.75 0 0 1 0 1.06L2.56 10l3.72 3.72a.75.75 0 0 1-1.06 1.06L.97 10.53a.75.75 0 0 1 0-1.06l4.25-4.25a.75.75 0 0 1 1.06 0Zm7.44 0a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L17.44 10l-3.72-3.72a.75.75 0 0 1 0-1.06ZM11.377 2.011a.75.75 0 0 1 .612.867l-2.5 14.5a.75.75 0 0 1-1.478-.255l2.5-14.5a.75.75 0 0 1 .866-.612Z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3
                  ref={card1TitleRef as React.RefObject<HTMLHeadingElement>}
                  data-text="Full-Stack"
                  className="font-space-grotesk text-white text-base uppercase tracking-wider mb-2"
                >
                  Full-Stack
                </h3>
                <p className="font-manrope text-[#727585] text-xs leading-relaxed">
                  End-to-end: React frontends, Node/Express APIs, MongoDB & PostgreSQL databases, JWT security, and PDF generation.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-gradient-to-br from-[#1a1f30] to-[#0f1321] border border-[#ff51fa]/10 hover:border-[#ff51fa]/40 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-[#ff51fa]/10 border border-[#ff51fa]/20 flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-[#ff51fa]">
                    <path d="M15.98 1.804a1 1 0 0 0-1.96 0l-.24 1.192a1 1 0 0 1-.784.785l-1.192.24a1 1 0 0 0 0 1.962l1.192.24a1 1 0 0 1 .785.785l.24 1.192a1 1 0 0 0 1.962 0l.24-1.192a1 1 0 0 1 .785-.785l1.192-.24a1 1 0 0 0 0-1.962l-1.192-.24a1 1 0 0 1-.785-.785l-.24-1.192ZM6.949 5.684a1 1 0 0 0-1.898 0l-.683 2.051a1 1 0 0 1-.633.633l-2.051.683a1 1 0 0 0 0 1.898l2.051.684a1 1 0 0 1 .633.632l.683 2.051a1 1 0 0 0 1.898 0l.683-2.051a1 1 0 0 1 .633-.633l2.051-.683a1 1 0 0 0 0-1.898l-2.051-.683a1 1 0 0 1-.633-.633L6.95 5.684Z" />
                  </svg>
                </div>
                <h3
                  ref={card2TitleRef as React.RefObject<HTMLHeadingElement>}
                  data-text="UI Polish"
                  className="font-space-grotesk text-white text-base uppercase tracking-wider mb-2"
                >
                  UI Polish
                </h3>
                <p className="font-manrope text-[#727585] text-xs leading-relaxed">
                  Framer Motion animations, custom design systems, Tailwind CSS, and Three.js/R3F for 3D immersive interfaces.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-gradient-to-br from-[#1a1f30] to-[#0f1321] border border-[#d575ff]/10 hover:border-[#d575ff]/40 transition-colors sm:col-span-2">
                <div className="w-8 h-8 rounded-lg bg-[#d575ff]/10 border border-[#d575ff]/20 flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-[#d575ff]">
                    <path fillRule="evenodd" d="M1 2.75A.75.75 0 0 1 1.75 2h16.5a.75.75 0 0 1 0 1.5H18v8.75A2.75 2.75 0 0 1 15.25 15h-1.072l.798 3.06a.75.75 0 0 1-1.452.38L13.41 18H6.59l-.114.44a.75.75 0 0 1-1.452-.38L5.823 15H4.75A2.75 2.75 0 0 1 2 12.25V3.5h-.25A.75.75 0 0 1 1 2.75Zm3.5.75v8.75c0 .69.56 1.25 1.25 1.25h8.5c.69 0 1.25-.56 1.25-1.25V3.5h-11Z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3
                  ref={card3TitleRef as React.RefObject<HTMLHeadingElement>}
                  data-text="Business Systems"
                  className="font-space-grotesk text-white text-base uppercase tracking-wider mb-2"
                >
                  Business Systems
                </h3>
                <p className="font-manrope text-[#727585] text-xs leading-relaxed">
                  Building real-world software — inventory tracking, RBAC security, PDF/XLSX reporting, multi-language support, and Swagger-documented APIs. Not just demos: production systems.
                </p>
              </div>

            </div>
          </SciFiReveal>
        </div>

        {/* ── Tech Stack Matrix ── */}
        <SciFiReveal direction="up" delay={0.1}>
          <div className="mb-6 flex items-center gap-4">
            <div className="h-[1px] w-12 bg-[#8ff5ff]" />
            <span className="font-inter text-[#8ff5ff] text-sm font-bold uppercase tracking-widest">
              Tech Stack
            </span>
          </div>
        </SciFiReveal>

        <SciFiReveal direction="up" delay={0.2}>
          <div className="rounded-2xl border border-[#727585]/15 bg-[#0d1124] overflow-hidden mb-20">
            {/* Category tabs */}
            <div className="flex border-b border-[#727585]/15">
              {(['Frontend', 'Backend', 'Tools'] as const).map((cat) => {
                const accent = CATEGORY_ACCENTS[cat];
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className="flex-1 py-4 font-space-grotesk text-xs uppercase tracking-widest transition-all duration-300 relative"
                    style={{
                      color: isActive ? accent : '#727585',
                      background: isActive ? `${accent}08` : 'transparent',
                    }}
                  >
                    {cat}
                    {isActive && (
                      <motion.div
                        layoutId="active-tab-bar"
                        className="absolute bottom-0 left-0 right-0 h-[2px]"
                        style={{ background: accent }}
                        transition={{ duration: 0.35, ease: EXPO_OUT }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Skill bars grid */}
            <div className="p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-5">
              {STACK[activeCategory].map((skill, i) => (
                <SkillBar
                  key={skill.name + activeCategory}
                  name={skill.name}
                  level={skill.level}
                  accent={CATEGORY_ACCENTS[activeCategory]}
                  delay={i * 0.06}
                />
              ))}
            </div>
          </div>
        </SciFiReveal>



        {/* Bottom rule */}
        <SciFiReveal direction="up" delay={0.3}>
          <div className="mt-20 flex items-center gap-6">
            <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-[#ff51fa]/20 to-transparent" />
            <span className="font-inter text-[#727585] text-[10px] uppercase tracking-[0.3em]">
              End of Profile
            </span>
            <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-[#ff51fa]/20 to-transparent" />
          </div>
        </SciFiReveal>
      </div>
    </section>
  );
};

export default About;
