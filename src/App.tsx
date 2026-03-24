import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-[#0a0e1a] min-h-screen text-[#e2e4f7] font-manrope selection:bg-[#8ff5ff]/30 selection:text-white pb-10">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      
      <footer className="py-8 border-t border-[#8ff5ff]/10 text-center bg-[#0a0e1a] relative z-10">
        <p className="font-space-grotesk text-sm text-[#727585] tracking-widest uppercase">
          &copy; {new Date().getFullYear()} Neon_Curator. All rights reserved. <br/>
          <span className="text-xs text-[#a7aabc] mt-2 block">Built with React & Tailwind.</span>
        </p>
      </footer>
    </div>
  );
}

export default App;
