import React from 'react';
import { motion } from 'motion/react';

const Navbar = () => {
  const navItems = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 w-full flex justify-between items-center px-8 md:px-16 py-8 z-[100] mix-blend-difference"
    >
      <div className="text-2xl font-bold tracking-tighter text-white">JS.</div>

      <ul className="hidden md:flex gap-12 text-[11px] uppercase tracking-[0.2em] font-medium text-white/70">
        {navItems.map((item) => (
          <li key={item} className="cursor-pointer hover:text-white transition-colors duration-300">
            <a href={`#${item.toLowerCase()}`}>{item}</a>
          </li>
        ))}
      </ul>

      <div className="md:hidden w-6 h-6 flex flex-col justify-between cursor-pointer">
        <span className="w-full h-[1px] bg-white"></span>
        <span className="w-full h-[1px] bg-white"></span>
      </div>
    </motion.nav>
  );
};

export default Navbar;
