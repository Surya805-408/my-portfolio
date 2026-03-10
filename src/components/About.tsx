import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

const About = () => {
  const containerRef = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x1 = useTransform(scrollYProgress, [0, 1], [0, -500]);
  const x2 = useTransform(scrollYProgress, [0, 1], [0, 500]);

  return (
    <section id="about" ref={containerRef} className="relative py-64 bg-[#050505] text-white overflow-hidden">
      {/* Large Parallax Text Background */}
      <div className="absolute inset-0 flex flex-col justify-center pointer-events-none opacity-5 select-none">
        <motion.h2 style={{ x: x1 }} className="text-[30vw] font-black whitespace-nowrap leading-none">
          CREATIVE DEVELOPER CREATIVE DEVELOPER
        </motion.h2>
        <motion.h2 style={{ x: x2 }} className="text-[30vw] font-black whitespace-nowrap leading-none italic">
          DESIGNER ENGINEER DESIGNER ENGINEER
        </motion.h2>
      </div>

      <div className="container mx-auto px-8 md:px-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-7">
            <motion.h3 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-7xl font-bold tracking-tighter mb-12 leading-[0.9]"
            >
              I BUILD DIGITAL <br />
              <span className="text-white/30">WEBSITES</span> THAT <br />
              PROFESSIONALLY DESIGNED.
            </motion.h3>
          </div>
          
          <div className="lg:col-span-5 lg:mt-32">
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-8 text-white/60 text-xl leading-relaxed"
            >
              <p>
                My work exists at the intersection of high-performance engineering and avant-garde design. 
                I don't just build websites; I craft immersive environments that tell a story.
              </p>
              <p>
                Every pixel is intentional. Every interaction is a conversation. 
                I leverage the latest in 3D technology and motion design to create 
                experiences that feel alive.
              </p>
              
              <div className="pt-8">
                <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
                    <span className="text-lg">→</span>
                  </div>
                  <span className="text-sm uppercase tracking-widest font-bold">My Philosophy</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
