import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Dashboards from './components/Dashboards';
import Projects from './components/Projects';
import Contact from './components/Contact';
import IntroSequence from './components/IntroSequence';
import NeuralGridBackground from './components/NeuralGridBackground';
import { useState } from 'react';

function App() {
  const [isIntroDone, setIsIntroDone] = useState(false);

  return (
    <>
      {!isIntroDone && <IntroSequence onComplete={() => setIsIntroDone(true)} />}
      
      <div className={`bg-[#0a0e1a] min-h-screen text-[#e2e4f7] font-manrope selection:bg-[#8ff5ff]/30 selection:text-white pb-10 transition-opacity duration-1000 ${!isIntroDone ? 'opacity-0 overflow-hidden h-screen' : 'opacity-100'}`}>
        
        {/* Background Canvas Layer */}
        {isIntroDone && <NeuralGridBackground />}

        {/* Content Layer */}
        <div className="relative z-10">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Projects />
            <Dashboards />
            <Contact />
          </main>
          
          <footer className="py-8 border-t border-[#8ff5ff]/10 text-center bg-[#0a0e1a] relative z-10">
            <p className="font-space-grotesk text-sm text-[#727585] tracking-widest uppercase">
              &copy; {new Date().getFullYear()} Neon_Curator. All rights reserved. <br/>
              <span className="text-xs text-[#a7aabc] mt-2 block">Built with React & Tailwind.</span>
            </p>
          </footer>
        </div>
      </div>
    </>
  );
}

export default App;
