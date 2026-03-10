import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';

const projects = [
  {
    title: "DEVCONNECT",
    category: "FULL STACK WEB APP",
    description:
      "A modern developer social platform where users can create profiles, share projects, and connect with other developers. Built with authentication, real-time updates, and responsive UI.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=2070",
    color: "#6366f1"
  },
  {
    title: "TASKFLOW",
    category: "CRUD APPLICATION",
    description:
      "A productivity task management app with full CRUD functionality. Users can create, update, delete, and organize tasks with a clean dashboard and intuitive workflow.",
    image:
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&q=80&w=2070",
    color: "#22c55e"
  },
  {
    title: "PIXELUI",
    category: "UI / UX DESIGN",
    description:
      "A modern UI/UX design system featuring reusable components, responsive layouts, and accessibility-focused design principles for scalable web applications.",
    image:
      "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&q=80&w=2070",
    color: "#f43f5e"
  }
];

const ProjectItem = ({ project, index }: { project: typeof projects[0], index: number }) => {
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-5, 5]);

  return (
    <motion.div 
      ref={ref}
      style={{ scale, opacity, rotate }}
      className="min-h-screen flex items-center justify-center py-20"
    >
      <div className="container mx-auto px-8 md:px-16 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <span className="text-white/30 text-xs uppercase tracking-[0.5em] mb-4 block">Project 0{index + 1}</span>
          <h3 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-none">
            {project.title}
          </h3>
          <p className="text-white/50 text-xl mb-12 max-w-md leading-relaxed">
            {project.description}
          </p>
          <div className="flex items-center gap-8">
            <button className="flex items-center gap-4 group">
              <span className="text-sm uppercase tracking-widest font-bold group-hover:mr-2 transition-all">View Case Study</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <div className="flex gap-4">
              <Github className="w-5 h-5 text-white/30 hover:text-white cursor-pointer transition-colors" />
              <ExternalLink className="w-5 h-5 text-white/30 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2 relative aspect-[4/5] md:aspect-square group overflow-hidden rounded-3xl">
          <motion.img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
          <div className="absolute inset-0 border-[20px] border-[#050505] rounded-3xl pointer-events-none" />
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="bg-[#050505] text-white">
      <div className="sticky top-0 h-screen flex items-center justify-center pointer-events-none z-0 overflow-hidden">
        <h2 className="text-[25vw] font-black text-white/5 whitespace-nowrap select-none">
          PORTFOLIO PORTFOLIO
        </h2>
      </div>
      
      <div className="relative z-10">
        {projects.map((project, index) => (
          <ProjectItem key={project.title} project={project} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
