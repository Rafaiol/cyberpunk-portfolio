import SciFiReveal from './SciFiReveal';

const Experience = () => {
  const experiences = [
    {
      id: "EXP-01",
      role: "Senior Frontend Engineer",
      company: "NeonCorp Innovations",
      timeframe: "2024 - PRESENT",
      description: "Led the development of a high-frequency trading dashboard using React, WebSockets, and custom WebGL shaders.",
      tech: ["React", "TypeScript", "WebGL", "Tailwind"]
    },
    {
      id: "EXP-02",
      role: "UI/UX Developer",
      company: "Synthetic Dynamics",
      timeframe: "2022 - 2024",
      description: "Bridged the gap between design and engineering, implementing complex glassmorphic design systems used by over 2M users.",
      tech: ["Vue.js", "Figma", "SCSS", "GSAP"]
    },
    {
      id: "EXP-03",
      role: "Digital Architect",
      company: "The Grid Agency",
      timeframe: "2020 - 2022",
      description: "Developed immersive promotional websites for AAA gaming titles, utilizing 3D models and scroll-hijacking animations.",
      tech: ["React", "Three.js", "Framer Motion"]
    }
  ];

  return (
    <section id="experience" className="relative py-24 bg-transparent z-10 border-t border-[#8ff5ff]/10">
      
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(114,117,133,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(114,117,133,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <SciFiReveal direction="up">
          <div className="mb-16">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-[#8ff5ff]"></div>
              <span className="font-inter text-[#8ff5ff] text-sm font-bold uppercase tracking-widest">Chronicle</span>
            </div>
            <h2 className="font-space-grotesk text-4xl md:text-5xl font-bold text-white uppercase tracking-tight">
              <span className="glitch-wrapper" data-text="EXPERIENCE LOG">
                <span className="glitch-text">
                  Experience <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8ff5ff] to-[#00eefc]">Log</span>
                </span>
              </span>
            </h2>
          </div>
        </SciFiReveal>

        <div className="space-y-8">
          {experiences.map((exp, idx) => (
            <SciFiReveal key={exp.id} direction={idx % 2 === 0 ? "left" : "right"} delay={0.1 * idx} width="w-full">
              <div className="group relative flex flex-col md:flex-row gap-6 md:gap-12 p-8 rounded-xl bg-[#141929]/80 backdrop-blur-md border border-[#727585]/10 hover:border-[#8ff5ff]/30 transition-all duration-500">
                
                {/* Animated Glow on Hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#8ff5ff]/0 via-[#8ff5ff]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl pointer-events-none"></div>

                {/* Timestamp / ID */}
                <div className="md:w-1/4 shrink-0 flex flex-col justify-between">
                  <span className="font-inter text-[#8ff5ff] text-xs font-bold uppercase tracking-[0.2em] mb-2 block">
                    {exp.id} // {exp.timeframe}
                  </span>
                  <span className="font-space-grotesk text-white text-xl uppercase tracking-wider hidden md:block opacity-20 group-hover:opacity-100 transition-opacity">
                    {exp.company.substring(0,2)}
                  </span>
                </div>

                {/* Details */}
                <div className="md:w-3/4">
                  <h3 className="font-space-grotesk text-2xl text-white uppercase tracking-wider mb-1 group-hover:text-[#8ff5ff] transition-colors">{exp.role}</h3>
                  <h4 className="font-manrope text-[#d575ff] text-sm uppercase tracking-widest mb-4">{exp.company}</h4>
                  <p className="font-manrope text-[#a7aabc] leading-relaxed mb-6">
                    {exp.description}
                  </p>
                  
                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t, index) => (
                      <span key={index} className="px-3 py-1 bg-[#262b40]/50 border border-[#727585]/30 rounded text-[#e2e4f7] font-inter text-xs tracking-widest uppercase">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </SciFiReveal>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
