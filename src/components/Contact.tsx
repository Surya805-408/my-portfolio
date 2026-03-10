import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, Linkedin, Github, ArrowUpRight } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-[#050505] text-white">
      <div className="container mx-auto px-8 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div>
            <h2 className="text-6xl md:text-8xl font-bold tracking-tighter mb-12">
              LET'S <br /> TALK.
            </h2>
            <p className="text-white/50 text-xl max-w-md leading-relaxed mb-12">
              Have a project in mind? Or just want to say hi? Feel free to reach out.
            </p>
            
            <div className="space-y-8">
              <a href="mailto:barigantijayasurya@gmail.com" className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/40">Email</p>
                  <p className="text-lg font-medium">barigantijayasurya@gmail.com</p>
                </div>
              </a>
              
              <a href="tel:+919493364805" className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/40">Phone</p>
                  <p className="text-lg font-medium">+91 9493364805</p>
                </div>
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-end">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <a 
                href="https://www.linkedin.com/in/jayasurya-805bariganti" 
                target="_blank" 
                rel="noreferrer"
                className="p-8 border border-white/10 rounded-2xl hover:bg-white/5 transition-colors group"
              >
                <div className="flex justify-between items-start mb-12">
                  <Linkedin className="w-8 h-8 text-white/40 group-hover:text-white transition-colors" />
                  <ArrowUpRight className="w-5 h-5 text-white/20 group-hover:text-white transition-colors" />
                </div>
                <p className="text-xl font-bold tracking-tight">LinkedIn</p>
              </a>

              <a 
                href="https://github.com/jayasurya805" 
                target="_blank" 
                rel="noreferrer"
                className="p-8 border border-white/10 rounded-2xl hover:bg-white/5 transition-colors group"
              >
                <div className="flex justify-between items-start mb-12">
                  <Github className="w-8 h-8 text-white/40 group-hover:text-white transition-colors" />
                  <ArrowUpRight className="w-5 h-5 text-white/20 group-hover:text-white transition-colors" />
                </div>
                <p className="text-xl font-bold tracking-tight">GitHub</p>
              </a>
            </div>

            <footer className="mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-4">
              <p className="text-white/30 text-xs uppercase tracking-widest">© 2026 JAYA SURYA. ALL RIGHTS RESERVED.</p>
              <p className="text-white/30 text-xs uppercase tracking-widest italic">BUILT WITH PASSION & CODE</p>
            </footer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
