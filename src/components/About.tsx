import React from 'react';
import { Terminal, Code, Cpu } from 'lucide-react';
import SciFiReveal from './SciFiReveal';
import { useIdleGlitch } from '../hooks/useIdleGlitch';

const About = () => {
  // All refs have independent 5-15s timing so each element glitches on its own
  const titleRef    = useIdleGlitch(5000, 15000);
  const taglineRef  = useIdleGlitch(5000, 15000);
  const bio1Ref     = useIdleGlitch(5000, 15000);
  const bio2Ref     = useIdleGlitch(5000, 15000);
  const eng1Ref     = useIdleGlitch(5000, 15000);
  const eng2Ref     = useIdleGlitch(5000, 15000);
  const eng3Ref     = useIdleGlitch(5000, 15000);
  const card1TitleRef = useIdleGlitch(5000, 15000);
  const card2TitleRef = useIdleGlitch(5000, 15000);
  const card3TitleRef = useIdleGlitch(5000, 15000);

  return (
    <section id="about" className="relative py-24 bg-transparent z-10 border-t border-[#8ff5ff]/10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <SciFiReveal direction="up">
          <div className="mb-16">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-[#ff51fa]"></div>
              <span
                ref={taglineRef as React.RefObject<HTMLSpanElement>}
                data-text="Data Record 01"
                className="font-inter text-[#ff51fa] text-sm font-bold uppercase tracking-widest"
              >Data Record 01</span>
            </div>
            <h2
              ref={titleRef as React.RefObject<HTMLHeadingElement>}
              data-text="ABOUT ENTITY"
              className="font-space-grotesk text-4xl md:text-5xl font-bold text-white uppercase tracking-tight"
            >
              <span className="glitch-wrapper" data-text="ABOUT ENTITY">
                <span className="glitch-text">
                  About <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff51fa] to-[#d575ff]">Entity</span>
                </span>
              </span>
            </h2>
          </div>
        </SciFiReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Biography Text Panel */}
          <SciFiReveal direction="left" delay={0.2} width="w-full">
            <div className="p-8 h-full rounded-xl bg-[#141929]/50 backdrop-blur-md border border-[#727585]/20 shadow-lg relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff51fa]/5 rounded-bl-[100px] transition-transform group-hover:scale-110"></div>
              
              <p
                ref={bio1Ref as React.RefObject<HTMLParagraphElement>}
                data-text="I am a digital architect specializing in immersive frontend experiences."
                className="font-manrope text-[#a7aabc] text-lg mb-6 leading-relaxed relative z-10"
              >
                I am a digital architect specializing in immersive frontend experiences. My core directive is to push the boundaries of what is visually and technically possible on the web, rejecting standard templates for bespoke, high-performance interfaces.
              </p>
              <p
                ref={bio2Ref as React.RefObject<HTMLParagraphElement>}
                data-text="Operating at the intersection of design and engineering."
                className="font-manrope text-[#a7aabc] text-lg leading-relaxed relative z-10"
              >
                Operating at the intersection of design and engineering, I specialize in React ecosystem, Three.js integrations, and custom CSS architectures that prioritize aesthetic impact without sacrificing accessibility.
              </p>
            </div>
          </SciFiReveal>

          {/* Core Directives / Mini Skills */}
          <SciFiReveal direction="right" delay={0.4} width="w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 h-full">
              
              <div className="p-6 rounded-xl bg-gradient-to-br from-[#1a1f30] to-[#0f1321] border border-[#8ff5ff]/10 hover:border-[#8ff5ff]/40 transition-colors">
                <Terminal className="text-[#8ff5ff] w-8 h-8 mb-4" />
                <h3
                  ref={card1TitleRef as React.RefObject<HTMLHeadingElement>}
                  data-text="Engineering"
                  className="font-space-grotesk text-white text-xl uppercase tracking-wider mb-2"
                >Engineering</h3>
                <p
                  ref={eng1Ref as React.RefObject<HTMLParagraphElement>}
                  data-text="Building scalable, resilient frontend architectures."
                  className="font-manrope text-[#a7aabc] text-sm"
                >Building scalable, resilient frontend architectures using React &amp; TypeScript.</p>
              </div>

              <div className="p-6 rounded-xl bg-gradient-to-br from-[#1a1f30] to-[#0f1321] border border-[#ff51fa]/10 hover:border-[#ff51fa]/40 transition-colors">
                <Code className="text-[#ff51fa] w-8 h-8 mb-4" />
                <h3
                  ref={card2TitleRef as React.RefObject<HTMLHeadingElement>}
                  data-text="Design Systems"
                  className="font-space-grotesk text-white text-xl uppercase tracking-wider mb-2"
                >Design Systems</h3>
                <p
                  ref={eng2Ref as React.RefObject<HTMLParagraphElement>}
                  data-text="Crafting cohesive visual languages."
                  className="font-manrope text-[#a7aabc] text-sm"
                >Crafting cohesive visual languages and translating them into robust code components.</p>
              </div>

              <div className="p-6 rounded-xl bg-gradient-to-br from-[#1a1f30] to-[#0f1321] border border-[#d575ff]/10 hover:border-[#d575ff]/40 transition-colors sm:col-span-2">
                <Cpu className="text-[#d575ff] w-8 h-8 mb-4" />
                <h3
                  ref={card3TitleRef as React.RefObject<HTMLHeadingElement>}
                  data-text="3D & WebGL Integration"
                  className="font-space-grotesk text-white text-xl uppercase tracking-wider mb-2"
                >3D &amp; WebGL Integration</h3>
                <p
                  ref={eng3Ref as React.RefObject<HTMLParagraphElement>}
                  data-text="Enhancing 2D spaces with 3D models via Three.js and Spline."
                  className="font-manrope text-[#a7aabc] text-sm"
                >Enhancing 2D spaces with 3D models via Three.js and Spline for maximum WOW factor.</p>
              </div>

            </div>
          </SciFiReveal>
        </div>
      </div>
    </section>
  );
};

export default About;
