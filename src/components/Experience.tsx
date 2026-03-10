import React from 'react';
import { motion } from 'motion/react';
import { Zap, Shield, Rocket, Target, Heart, Globe } from 'lucide-react';

const features = [
  { title: "PERFORMANCE", icon: Zap, desc: "Ultra-fast load times and smooth interactions." },
  { title: "SECURITY", icon: Shield, desc: "Built with the highest standards of data protection." },
  { title: "SCALABILITY", icon: Rocket, desc: "Designed to grow with your business needs." },
  { title: "PRECISION", icon: Target, desc: "Pixel-perfect design and meticulous code." },
  { title: "PASSION", icon: Heart, desc: "Every project is a labor of love and creativity." },
  { title: "GLOBAL", icon: Globe, desc: "Reaching audiences across all borders and cultures." },
];

const Experience = () => {
  return (
    <section id="experience" className="py-32 bg-[#050505] text-white overflow-hidden">
      <div className="container mx-auto px-8 md:px-16">
        <div className="mb-24">
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter leading-none">
            THE <br /> <span className="stroke-text italic">EXPERIENCE</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="p-12 border border-white/5 rounded-[2rem] bg-white/[0.02] backdrop-blur-xl group hover:border-white/20 transition-all duration-500"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:bg-white group-hover:text-black transition-all duration-500">
                <feature.icon className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-bold tracking-tight mb-4">{feature.title}</h4>
              <p className="text-white/40 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
