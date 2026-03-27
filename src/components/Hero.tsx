import React from 'react';
import SciFiReveal from './SciFiReveal';
import { useIdleGlitch } from '../hooks/useIdleGlitch';

const Hero = () => {
  // Name (3-9 seconds - more frequent, it's the focal point)
  const nameRef = useIdleGlitch(3000, 9000);

  // All other hero elements (5-15 seconds each, independent)
  const statusRef = useIdleGlitch(5000, 15000);
  const descRef = useIdleGlitch(5000, 15000);
  const locationRef = useIdleGlitch(5000, 15000);
  const specialtyRef = useIdleGlitch(5000, 15000);
  const expRef = useIdleGlitch(5000, 15000);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Cyberpunk Grid/Glow elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#8ff5ff]/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#ff51fa]/10 rounded-full blur-[120px]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(143,245,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(143,245,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)]"></div>
      </div>

      {/* Spline container */}
      <div id="spline-container" className="absolute inset-0 z-0 flex items-center justify-center">
        <div className="w-[80vw] h-[60vh] border border-dashed border-[#8ff5ff]/30 flex items-center justify-center rounded-lg bg-[#0a0e1a]/50 backdrop-blur-sm hidden">
           <span className="text-[#8ff5ff]/50 font-space-grotesk tracking-widest text-xl">Spline 3D Model Placeholder</span>
        </div>
      </div>

      {/* Hero Content Panels */}
      <div className="relative z-10 container mx-auto px-6 flex flex-col md:flex-row items-center justify-between w-full">
        
        {/* Left Panel: Intro Text */}
        <div className="w-full h-full p-8 rounded-xl bg-[#141929]/70 backdrop-blur-xl border border-[#8ff5ff]/10 shadow-[0_20px_40px_rgba(0,0,0,0.6)] group md:w-5/12">
          
          <SciFiReveal direction="up" delay={0.2} width="w-full">
            <p
              ref={statusRef as React.RefObject<HTMLParagraphElement>}
              data-text="System Online // Status: Creative"
              className="font-inter text-[#8ff5ff] mb-4 text-sm font-bold uppercase tracking-widest"
            >
              System Online // Status: Creative
            </p>
          </SciFiReveal>

          <SciFiReveal direction="left" delay={0.6} width="w-full">
            {/* Name replaces "Synthetic Sublime" — glitches every 3-9 seconds */}
            <h1
              ref={nameRef as React.RefObject<HTMLHeadingElement>}
              data-text="Anis Bensenouci"
              className="font-space-grotesk text-4xl md:text-5xl font-bold text-white mb-6 uppercase leading-tight tracking-tight"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8ff5ff] to-[#00eefc]">
                Anis Bensenouci
              </span>
            </h1>
          </SciFiReveal>

          <SciFiReveal direction="up" delay={1.0} width="w-full">
            <p
              ref={descRef as React.RefObject<HTMLParagraphElement>}
              data-text="Architecting digital ecosystems at the intersection of neural networks and high-end brutalism."
              className="font-manrope text-[#a7aabc] text-lg mb-8 leading-relaxed relative z-10"
            >
              Architecting digital ecosystems at the intersection of neural networks and high-end brutalism. A curator of light, data, and the infinite void.
            </p>
          </SciFiReveal>

          <SciFiReveal direction="up" delay={1.4} width="w-full">
            <div className="flex flex-wrap gap-4 relative z-10">
              <a href="#projects" className="px-8 py-4 bg-gradient-to-br from-[#8ff5ff] to-[#00deec] text-[#0a0e1a] font-space-grotesk font-bold uppercase tracking-widest text-sm hover:shadow-[0_0_20px_rgba(143,245,255,0.6)] transition-all duration-300">
                <span className="glitch-wrapper glitch-dark" data-text="VIEW DATABASE">
                  <span className="glitch-text">View Database</span>
                </span>
              </a>
              <a href="#contact" className="px-8 py-4 border border-[#727585]/30 text-[#e2e4f7] font-space-grotesk font-bold uppercase tracking-widest text-sm hover:bg-[#8ff5ff]/10 hover:border-[#8ff5ff]/50 transition-all duration-300">
                <span className="glitch-wrapper" data-text="INITIALIZE CONTACT">
                  <span className="glitch-text">Initialize Contact</span>
                </span>
              </a>
            </div>
          </SciFiReveal>
          
          {/* Subtle floating overlay accent */}
          <div className="absolute top-0 right-0 w-32 h-full bg-[#8ff5ff]/5 blur-2xl transform translate-x-full group-hover:translate-x-0 transition-transform duration-1000 pointer-events-none"></div>
        </div>

        {/* Right Panel: Quick Stats/Info */}
        <div className="w-full md:w-3/12 mt-12 md:mt-0 space-y-6">
          <SciFiReveal direction="right" delay={1.8} width="w-full">
            <div className="p-6 rounded-xl bg-[#141929]/70 backdrop-blur-xl border border-[#ff51fa]/10 shadow-[0_20px_40px_rgba(0,0,0,0.6)] flex items-center justify-between hover:border-[#ff51fa]/50 transition-colors">
              <span className="font-inter text-[#a7aabc] uppercase text-xs tracking-widest">Location</span>
              <span
                ref={locationRef as React.RefObject<HTMLSpanElement>}
                data-text="CYBER_CITY_01"
                className="font-space-grotesk text-[#e2e4f7] text-sm tracking-wider"
              >CYBER_CITY_01</span>
            </div>
          </SciFiReveal>
          <SciFiReveal direction="right" delay={2.1} width="w-full">
            <div className="p-6 rounded-xl bg-[#141929]/70 backdrop-blur-xl border border-[#d575ff]/10 shadow-[0_20px_40px_rgba(0,0,0,0.6)] flex items-center justify-between hover:border-[#d575ff]/50 transition-colors">
              <span className="font-inter text-[#a7aabc] uppercase text-xs tracking-widest">Specialty</span>
              <span
                ref={specialtyRef as React.RefObject<HTMLSpanElement>}
                data-text="FRONTEND_DEV"
                className="font-space-grotesk text-[#00eefc] text-sm tracking-wider"
              >FRONTEND_DEV</span>
            </div>
          </SciFiReveal>
          <SciFiReveal direction="right" delay={2.4} width="w-full">
            <div className="p-6 rounded-xl bg-[#141929]/70 backdrop-blur-xl border border-[#8ff5ff]/10 shadow-[0_20px_40px_rgba(0,0,0,0.6)] flex items-center justify-between hover:border-[#8ff5ff]/50 transition-colors">
              <span className="font-inter text-[#a7aabc] uppercase text-xs tracking-widest">Experience</span>
              <span
                ref={expRef as React.RefObject<HTMLSpanElement>}
                data-text="> 5 YEARS"
                className="font-space-grotesk text-[#ff51fa] text-sm tracking-wider"
              >&gt; 5 YEARS</span>
            </div>
          </SciFiReveal>
        </div>

      </div>
    </section>
  );
};

export default Hero;
