import React from 'react';
import HeroCanvas from './HeroCanvas';
import Typewriter from './Typewriter';
import { motion } from 'framer-motion';
import { personalInfo } from '../data';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <HeroCanvas />
      
      <div className="z-10 text-center px-4 max-w-5xl mx-auto pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-xl md:text-2xl font-medium dark:text-slate-400 text-slate-500 mb-4 tracking-wide uppercase">
            Hello, I am
          </h2>
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-black mb-6 tracking-tighter dark:text-white text-slate-900">
            {personalInfo.name}
          </h1>
          
          <div className="text-2xl md:text-4xl font-light dark:text-slate-400 text-slate-600 mb-10 h-10">
            <Typewriter texts={personalInfo.title.split(' | ')} />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <a 
              href="#projects" 
              className="px-8 py-4 bg-primary text-white rounded-full font-semibold hover:bg-blue-600 transition-all hover:scale-105 shadow-[0_0_20px_rgba(59,130,246,0.4)] w-full sm:w-auto"
            >
              View Projects
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 dark:bg-white/5 bg-slate-100 border dark:border-white/20 border-slate-300 dark:hover:border-white/60 hover:border-slate-400 dark:hover:bg-white/10 hover:bg-slate-200 text-foreground rounded-full font-semibold transition-all hover:scale-105 backdrop-blur-md w-full sm:w-auto"
            >
              Contact Me
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <a href="#about" className="dark:text-slate-400 text-slate-500 hover:text-primary transition-colors">
          <ChevronDown size={32} />
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
