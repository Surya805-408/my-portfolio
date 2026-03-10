import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Canvas } from '@react-three/fiber';
import Scene from './ThreeScene';

const Hero = () => {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.2], [0, -100]);

  return (
    <section id="home" className="relative h-[200vh] w-full bg-[#050505]">
      {/* Sticky 3D Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Canvas dpr={[1, 2]}>
            <Scene />
          </Canvas>
        </div>

        <motion.div 
          style={{ opacity, scale, y }}
          className="relative h-full flex items-center justify-center z-10 pointer-events-none"
        >
          <div className="container mx-auto px-8 md:px-16 text-center">
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.1em" }}
              animate={{ opacity: 1, letterSpacing: "0.4em" }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="text-white/40 text-[10px] md:text-xs uppercase mb-8"
            >
              The Future of Digital Interaction
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-7xl md:text-[15vw] font-black text-white leading-none tracking-tighter"
            >
              JAYA<span className="stroke-text"> SURYA</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="mt-12 flex flex-col items-center"
            >
              <p className="text-white/50 max-w-md text-sm md:text-base leading-relaxed mb-8">
                Creative Web Developer , A creative laboratory where code meets consciousness. 
                Pushing the boundaries of what's possible on the web.
              </p>
              <div className="w-px h-24 bg-gradient-to-b from-white/50 to-transparent" />
            </motion.div>
          </div>
        </motion.div>
      </div>
      
      {/* Transition Spacer */}
      <div className="h-screen" />
    </section>
  );
};

export default Hero;
