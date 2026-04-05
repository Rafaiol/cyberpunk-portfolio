import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Dashboards', href: '#dashboards' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed w-full z-50 top-0 border-b border-[#8ff5ff]/10 bg-[#0a0e1a]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a href="#" className="font-space-grotesk font-bold text-2xl tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-[#8ff5ff] to-[#ff51fa]">
              NEON_CURATOR
            </a>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-[#e2e4f7] hover:text-[#8ff5ff] transition-colors duration-300 font-manrope text-sm uppercase tracking-wider"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                className="px-6 py-2 border border-[#ff51fa]/50 text-[#ff51fa] hover:bg-[#ff51fa]/10 transition-all duration-300 font-space-grotesk text-sm uppercase tracking-widest"
                style={{ boxShadow: '0 0 10px rgba(255, 81, 250, 0.2)' }}
              >
                <span className="glitch-wrapper" data-text="HIRE ME">
                  <span className="glitch-text">Hire Me</span>
                </span>
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-3 text-[#8ff5ff] hover:text-white focus:outline-none rounded-lg hover:bg-[#8ff5ff]/10 transition-colors"
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0a0e1a]/95 backdrop-blur-xl border-b border-[#8ff5ff]/10 shadow-2xl">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-4 py-3 rounded-lg text-base font-space-grotesk uppercase tracking-wider text-[#e2e4f7] hover:text-[#8ff5ff] hover:bg-[#1a1f30]/50 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 px-4">
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="block text-center px-6 py-3 border border-[#ff51fa]/50 rounded-lg text-[#ff51fa] hover:bg-[#ff51fa]/10 transition-all duration-300 font-space-grotesk text-sm uppercase tracking-widest"
                style={{ boxShadow: '0 0 10px rgba(255, 81, 250, 0.2)' }}
              >
                <span className="glitch-wrapper" data-text="HIRE ME">
                  <span className="glitch-text">Hire Me</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
