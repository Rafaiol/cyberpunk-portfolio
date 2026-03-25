import { ExternalLink, Github } from 'lucide-react';
import SciFiReveal from './SciFiReveal';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Neon Nexus Dashboard",
      category: "Web Application",
      description: "A real-time analytics dashboard monitoring distributed grid networks. Features custom neon-themed charts and websocket integrations.",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
      color: "#8ff5ff"
    },
    {
      id: 2,
      title: "Project: SYNTH",
      category: "E-Commerce",
      description: "An immersive storefront for high-end cybernetic enhancements. Built with Next.js, featuring 3D product configurators using Spline.",
      image: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&q=80&w=800",
      color: "#ff51fa"
    },
    {
      id: 3,
      title: "Data Core API",
      category: "Backend Architecture",
      description: "Scalable microservices architecture built with Node.js and Rust. Handles high-throughput sensor telemetry in real-time.",
      image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800",
      color: "#d575ff"
    }
  ];

  return (
    <section id="projects" className="relative py-24 bg-transparent z-10 border-t border-[#8ff5ff]/10">
      <div className="max-w-7xl mx-auto px-6">
        
        <SciFiReveal direction="up">
          <div className="mb-16">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-[#d575ff]"></div>
              <span className="font-inter text-[#d575ff] text-sm font-bold uppercase tracking-widest">Database</span>
            </div>
            <h2 className="font-space-grotesk text-4xl md:text-5xl font-bold text-white uppercase tracking-tight">
              <span className="glitch-wrapper" data-text="FEATURED PROJECTS">
                <span className="glitch-text">
                  Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d575ff] to-[#ff51fa]">Projects</span>
                </span>
              </span>
            </h2>
          </div>
        </SciFiReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <SciFiReveal key={project.id} direction="up" delay={0.15 * idx} width="w-full">
              <div className="group flex h-full flex-col bg-[#141929] rounded-xl overflow-hidden border border-[#727585]/20 hover:border-current transition-colors duration-300" style={{ borderColor: project.color ? `var(--hover-color, ${project.color}33)` : '' }}>
                
                {/* Image Container with Cyber Overlay */}
                <div className="relative h-48 overflow-hidden shrink-0">
                  <div className="absolute inset-0 bg-[#0a0e1a]/40 z-10 transition-opacity duration-300 group-hover:opacity-0"></div>
                  {/* Glitch Overlay Effect */}
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==')] z-20 pointer-events-none mix-blend-overlay"></div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <span className="font-inter text-xs font-bold uppercase tracking-widest mb-2" style={{ color: project.color }}>
                    {project.category}
                  </span>
                  <h3 className="font-space-grotesk text-2xl text-white uppercase tracking-wider mb-4 group-hover:text-white transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-manrope text-[#a7aabc] mb-8 flex-1">
                    {project.description}
                  </p>
                  
                  {/* Footer Links */}
                  <div className="flex items-center justify-between border-t border-[#727585]/20 pt-4 mt-auto">
                    <a href="#" className="flex items-center gap-2 font-inter text-xs uppercase tracking-widest text-[#e2e4f7] hover:text-white transition-colors" style={{ color: project.color }}>
                      <ExternalLink size={16} /> Live Demo
                    </a>
                    <a href="#" className="flex items-center gap-2 font-inter text-xs uppercase tracking-widest text-[#727585] hover:text-white transition-colors">
                      <Github size={16} /> Source
                    </a>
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

export default Projects;
