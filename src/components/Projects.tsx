import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, ChevronRight, ChevronLeft } from 'lucide-react';
import SciFiReveal from './SciFiReveal';
import './ProjectsCarousel.css';

/* ─── Project data ─────────────────────────────────────────── */
const projects = [
  {
    id: 1,
    title: 'Neon Nexus',
    category: 'Web App',
    description:
      'A real-time analytics dashboard monitoring distributed grid networks. Custom neon-themed charts and websocket integrations.',
    image:
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
    color: '#8ff5ff',
  },
  {
    id: 2,
    title: 'Project: SYNTH',
    category: 'E-Commerce',
    description:
      'Immersive storefront for high-end cybernetic enhancements. Built with Next.js, featuring 3D product configurators using Spline.',
    image:
      'https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&q=80&w=800',
    color: '#ff51fa',
  },
  {
    id: 3,
    title: 'Data Core API',
    category: 'Backend',
    description:
      'Scalable microservices architecture built with Node.js and Rust. Handles high-throughput sensor telemetry in real-time.',
    image:
      'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800',
    color: '#d575ff',
  },
  {
    id: 4,
    title: 'Cyber Deck V2',
    category: 'Hardware UI',
    description:
      'OS interface for portable cyber decks. Heavily terminal-inspired with real-time system diagnostics.',
    image:
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800',
    color: '#ff2a2a',
  },
  {
    id: 5,
    title: 'Neural Link',
    category: 'Brain-Comp Interface',
    description:
      'Web dashboard to visualise neural activity patterns in real-time via WebSockets and WebGL.',
    image:
      'https://images.unsplash.com/photo-1620712948343-0008eccfc75c?auto=format&fit=crop&q=80&w=800',
    color: '#2a5aff',
  },
];

const VISIBLE = 3; // always show 3 side by side

/* ─── Per-card variants ─────────────────────────────────────
   direction: 'fwd'  → new card enters from right, old exits left
   direction: 'bwd'  → new card enters from left, old exits right
   We encode the direction in custom so AnimatePresence can read it.
──────────────────────────────────────────────────────────── */
const makeVariants = (dir: 'fwd' | 'bwd', slotDelay: number) => ({
  hidden: {
    x: dir === 'fwd' ? 140 : -140,
    opacity: 0,
    filter: 'blur(18px)',
  },
  visible: {
    x: 0,
    opacity: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 1.1,           // ← slower enter
      delay: slotDelay,
      ease: [0.16, 1, 0.3, 1], // ease-out-expo
    },
  },
  exit: {
    x: dir === 'fwd' ? -140 : 140,
    opacity: 0,
    filter: 'blur(10px)',
    transition: {
      duration: 0.55,          // ← slightly slower exit too
      ease: [0.7, 0, 0.84, 0], // ease-in-expo
    },
  },
});

/* Scan-line sweep that runs over each entering card */
const scanVariants = {
  hidden: { top: '0%', opacity: 0 },
  visible: {
    top: '105%',
    opacity: [0, 0.9, 0.9, 0],
    transition: { duration: 0.55, ease: 'linear', delay: 0 },
  },
};

/* ─── Component ────────────────────────────────────────────── */
const Projects = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [windowStart, setWindowStart] = useState(0);
  const [dir, setDir] = useState<'fwd' | 'bwd'>('fwd');
  const [hasEntered, setHasEntered] = useState(false);
  const [scanKey, setScanKey] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const maxStart = Math.max(0, projects.length - VISIBLE);

  // Pointer-drag refs
  const dragStartX = useRef(0);
  const hasFired = useRef(false); // prevent multiple triggers per drag
  const DRAG_THRESHOLD = 60; // px

  /* ── Trigger entry animation once on viewport enter ───── */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setHasEntered(true); obs.disconnect(); } },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  /* ── Navigation handlers ────────────────────────────────── */
  const goNext = () => {
    if (windowStart >= maxStart) return;
    setDir('fwd');
    setScanKey(k => k + 1);
    setWindowStart(i => i + 1);
  };

  const goPrev = () => {
    if (windowStart <= 0) return;
    setDir('bwd');
    setScanKey(k => k + 1);
    setWindowStart(i => i - 1);
  };

  const visibleProjects = projects.slice(windowStart, windowStart + VISIBLE);

  /* ── Pointer drag handlers ──────────────────────────────── */
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    hasFired.current = false;
    setIsDragging(true);
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || hasFired.current) return;
    const delta = dragStartX.current - e.clientX;
    if (delta > DRAG_THRESHOLD) {
      hasFired.current = true;
      goNext();
    } else if (delta < -DRAG_THRESHOLD) {
      hasFired.current = true;
      goPrev();
    }
  };

  const onPointerUp = () => setIsDragging(false);

  /* ─── Render ──────────────────────────────────────────── */
  return (
    <section id="projects" className="relative py-24 bg-transparent z-10 border-t border-[#8ff5ff]/10">
      <div ref={sectionRef} className="max-w-7xl mx-auto px-6">

        {/* ── Section header ── */}
        <SciFiReveal direction="up">
          <div className="mb-16">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-[#d575ff]" />
              <span className="font-inter text-[#d575ff] text-sm font-bold uppercase tracking-widest">
                Database
              </span>
            </div>
            <h2 className="font-space-grotesk text-4xl md:text-5xl font-bold text-white uppercase tracking-tight">
              <span className="glitch-wrapper" data-text="FEATURED PROJECTS">
                <span className="glitch-text">
                  Featured{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d575ff] to-[#ff51fa]">
                    Projects
                  </span>
                </span>
              </span>
            </h2>
          </div>
        </SciFiReveal>

        {/* ── Card grid (draggable) ── */}
        <div
          className="projects-grid"
          style={{ cursor: isDragging ? 'grabbing' : 'grab', userSelect: 'none' }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {hasEntered && visibleProjects.map((project, slotIdx) => {
              /*
               * On initial entry (no navigation yet):
               *   all 3 cards enter from the right, staggered.
               * On click navigation:
               *   only the newly-appearing card(s) need a stagger; we
               *   give arriving slots a small delay proportional to slot index.
               */
              const isInitialEntry = scanKey === 0;
              const delay = isInitialEntry ? slotIdx * 0.32 : 0; // ← more stagger
              const variants = makeVariants(dir, delay);

              return (
                <motion.div
                  key={project.id}
                  className="relative"
                  variants={variants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  {/* Cyberpunk scan-line sweep */}
                  <motion.div
                    key={`scan-${scanKey}-${project.id}`}
                    className="pointer-events-none absolute left-0 right-0 h-[2px] bg-[#8ff5ff] shadow-[0_0_14px_#8ff5ff] z-50"
                    variants={scanVariants}
                    initial="hidden"
                    animate="visible"
                  />

                  <ProjectCard project={project} />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* ── Navigation bar ── */}
        <div className="flex items-center justify-between mt-12">
          {/* Pip indicators */}
          <div className="carousel-pips">
            {Array.from({ length: maxStart + 1 }).map((_, pipIdx) => (
              <div
                key={pipIdx}
                className={`carousel-pip${pipIdx === windowStart ? ' active' : ''}`}
              />
            ))}
          </div>

          {/* Arrow buttons */}
          <div className="flex gap-3">
            <button
              className="carousel-btn"
              onClick={goPrev}
              disabled={windowStart === 0}
              aria-label="Previous projects"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              className="carousel-btn"
              onClick={goNext}
              disabled={windowStart === maxStart}
              aria-label="Next projects"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

/* ─── Project Card ─────────────────────────────────────────── */
interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  color: string;
}

const ProjectCard = ({ project }: { project: Project }) => (
  <div
    className="group flex flex-col h-full bg-[#141929] rounded-xl overflow-hidden border transition-colors duration-300"
    style={{ borderColor: `${project.color}33` }}
  >
    {/* Image */}
    <div className="relative h-48 overflow-hidden shrink-0">
      <div className="absolute inset-0 bg-[#0a0e1a]/40 z-10 transition-opacity duration-300 group-hover:opacity-0" />
      <div className="absolute inset-0 z-20 pointer-events-none mix-blend-overlay"
        style={{ backgroundImage: "url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==')" }}
      />
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
      />
      {/* Neon colour glow on hover */}
      <div
        className="absolute inset-0 z-10 opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at center, ${project.color}, transparent 70%)` }}
      />
    </div>

    {/* Content */}
    <div className="p-6 flex-1 flex flex-col gap-3">
      <span className="font-inter text-xs font-bold uppercase tracking-widest" style={{ color: project.color }}>
        {project.category}
      </span>
      <h3 className="font-space-grotesk text-xl text-white uppercase tracking-wider">
        {project.title}
      </h3>
      <p className="font-manrope text-[#a7aabc] text-sm leading-relaxed flex-1">
        {project.description}
      </p>

      {/* Links */}
      <div className="flex items-center justify-between border-t border-[#727585]/20 pt-4 mt-auto">
        <a href="#" className="flex items-center gap-2 font-inter text-xs uppercase tracking-widest hover:brightness-125 transition-all" style={{ color: project.color }}>
          <ExternalLink size={15} /> Live Demo
        </a>
        <a href="#" className="flex items-center gap-2 font-inter text-xs uppercase tracking-widest text-[#727585] hover:text-white transition-colors">
          <Github size={15} /> Source
        </a>
      </div>
    </div>
  </div>
);

export default Projects;
