import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import img1 from "./assets/img1.jpeg";
import img2 from "./assets/img2.jpeg";
import img3 from "./assets/img3.jpeg";
import img4 from "./assets/img4.jpeg";


const images = [img1, img2, img3, img4];
// [
//   "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1964",
//   "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&q=80&w=1935",
//   "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=2070",
//   "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=2070",
// ];

const Gallery = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  return (
    <section ref={containerRef} className="py-64 bg-[#050505] overflow-hidden">
      <div className="container mx-auto px-8 md:px-16">
        <div className="mb-32 text-center">
          <h2 className="text-5xl md:text-9xl font-black tracking-tighter uppercase italic opacity-20">MY GALLERY</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {images.map((src, i) => {
            const y = useTransform(scrollYProgress, [0, 1], [0, (i + 1) * -150]);
            const rotate = useTransform(scrollYProgress, [0, 1], [0, (i % 2 === 0 ? 10 : -10)]);

            return (
              <motion.div
                key={i}
                style={{ y, rotate }}
                className="relative aspect-[3/4] rounded-2xl overflow-hidden group border border-white/5"
              >
                <img
                  src={src}
                  alt={`Gallery ${i}`}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
