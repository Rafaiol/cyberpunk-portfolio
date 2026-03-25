import SciFiReveal from './SciFiReveal';

const Contact = () => {
  return (
    <section id="contact" className="relative py-24 bg-transparent z-10 border-t border-[#8ff5ff]/10 overflow-hidden">
      
      {/* Heavy glow effect on bottom right */}
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[#8ff5ff]/5 blur-[150px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Contact Header text */}
        <SciFiReveal direction="up">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-[#00eefc]"></div>
              <span className="font-inter text-[#00eefc] text-sm font-bold uppercase tracking-widest">Ping Function</span>
              <div className="h-[1px] w-12 bg-[#00eefc]"></div>
            </div>
            <h2 className="font-space-grotesk text-4xl md:text-5xl font-bold text-white uppercase tracking-tight mb-4">
              <span className="glitch-wrapper" data-text="INITIALIZE CONNECTION">
                <span className="glitch-text">
                  Initialize <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8ff5ff] to-[#00eefc]">Connection</span>
                </span>
              </span>
            </h2>
            <p className="font-manrope text-[#a7aabc] text-lg max-w-2xl mx-auto">
              My neural link is open for new opportunities, collaborations, and queries. Send a data packet to initiate the handshake protocol.
            </p>
          </div>
        </SciFiReveal>

        {/* Contact Form Board */}
        <SciFiReveal direction="up" delay={0.2}>
          <div className="bg-[#141929]/80 backdrop-blur-xl border border-[#727585]/20 p-8 md:p-12 rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.8)]">
            <form className="space-y-8">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="font-inter text-xs text-[#a7aabc] uppercase tracking-widest">Identifier [Name]</label>
                  <input 
                    type="text" 
                    className="w-full bg-[#0a0e1a] border-b-2 border-[#727585]/30 px-4 py-3 text-white font-space-grotesk tracking-wide focus:outline-none focus:border-[#8ff5ff] focus:bg-[#8ff5ff]/5 transition-all duration-300"
                    placeholder="Enter alias"
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-inter text-xs text-[#a7aabc] uppercase tracking-widest">Routing [Email]</label>
                  <input 
                    type="email" 
                    className="w-full bg-[#0a0e1a] border-b-2 border-[#727585]/30 px-4 py-3 text-white font-space-grotesk tracking-wide focus:outline-none focus:border-[#ff51fa] focus:bg-[#ff51fa]/5 transition-all duration-300"
                    placeholder="Enter secure address"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-inter text-xs text-[#a7aabc] uppercase tracking-widest">Payload [Message]</label>
                <textarea 
                  rows={4}
                  className="w-full bg-[#0a0e1a] border-b-2 border-[#727585]/30 px-4 py-3 text-white font-space-grotesk tracking-wide focus:outline-none focus:border-[#00eefc] focus:bg-[#00eefc]/5 transition-all duration-300 resize-none"
                  placeholder="Enter encrypted message contents"
                ></textarea>
              </div>

              <div className="pt-4 flex justify-end">
                <button 
                  type="button" 
                  className="group relative px-8 py-4 bg-[#8ff5ff] text-[#0a0e1a] font-space-grotesk font-bold uppercase tracking-widest text-sm transition-all duration-300 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2 glitch-wrapper glitch-dark" data-text="TRANSMIT DATA">
                    <span className="glitch-text flex items-center gap-2">
                      Transmit Data
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </span>
                  </span>
                  <div className="absolute inset-0 border-[2px] border-[#0a0e1a]"></div>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
                </button>
              </div>

            </form>
          </div>
        </SciFiReveal>

      </div>
    </section>
  );
};

export default Contact;
