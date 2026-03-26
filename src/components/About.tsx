import React from 'react';
import { motion } from 'framer-motion';
import { educationData } from '../data';
import { ExternalLink, Presentation, Code2, Briefcase } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-2">Discover</h2>
          <h3 className="text-3xl md:text-5xl font-black mb-6">About Me</h3>
          <div className="w-24 h-1 bg-primary/50 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Bio Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-2xl font-bold mb-6 dark:text-slate-200 text-slate-800">
              Passionate Developer & Creative Editor
            </h4>
            <div className="space-y-4 dark:text-slate-400 text-slate-600 text-lg leading-relaxed">
              <p>
                As a B.Tech + MBA student in my 3rd year, I bridge the gap between technical execution and strategic business thinking. 
              </p>
              <p>
                My passion lies in crafting high-performance applications and compiling compelling visual narratives. Currently, I work as a <span className="text-primary font-semibold">Video Editor at ByteBound</span>, where I refine digital storytelling.
              </p>
              <div className="pt-4">
                <a 
                  href="https://www.bytebound.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 glass rounded-xl hover:bg-white/10 transition-colors dark:text-white text-slate-800 font-medium hover:scale-105 duration-300"
                >
                  Visit ByteBound
                  <ExternalLink size={18} />
                </a>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="p-4 glass-card rounded-2xl flex flex-col items-center justify-center text-center hover:border-primary/50 transition-colors">
                <Code2 className="text-primary mb-2" size={32} />
                <span className="font-bold text-xl dark:text-white text-slate-800">Web & App</span>
                <span className="text-sm dark:text-slate-400 text-slate-500">Development</span>
              </div>
              <div className="p-4 glass-card rounded-2xl flex flex-col items-center justify-center text-center hover:border-purple-500/50 transition-colors">
                <Presentation className="text-purple-500 mb-2" size={32} />
                <span className="font-bold text-xl dark:text-white text-slate-800">Video</span>
                <span className="text-sm dark:text-slate-400 text-slate-500">Editing</span>
              </div>
            </div>
          </motion.div>

          {/* Education Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            id="education"
          >
            <h4 className="text-2xl font-bold mb-8 flex items-center gap-3 dark:text-white text-slate-800">
              <Briefcase className="text-primary" /> Education Journey
            </h4>
            
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 dark:before:via-white/20 before:to-transparent">
              
              {educationData.map((edu, index) => (
                <motion.div 
                  key={index} 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border dark:border-white/20 border-slate-300 dark:bg-slate-900 bg-white group-[.is-active]:bg-primary/20 group-[.is-active]:border-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-all">
                    <div className="w-3 h-3 rounded-full dark:bg-slate-500 bg-slate-400 group-[.is-active]:bg-primary group-hover:scale-150 transition-transform duration-300 shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
                  </div>

                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-6 rounded-2xl hover:-translate-y-1 transition-transform cursor-pointer hover:border-primary/30">
                    <div className="flex items-center justify-between space-x-2 mb-1">
                      <div className="font-bold dark:text-slate-100 text-slate-800">{edu.degree}</div>
                      <time className="text-xs font-medium px-2 py-1 dark:bg-white/5 bg-primary/10 text-primary rounded-full">
                        {edu.startDate} - {edu.endDate}
                      </time>
                    </div>
                    <div className="text-sm dark:text-slate-300 text-slate-600 mb-2">{edu.institution}</div>
                    <p className="dark:text-slate-400 text-slate-500 text-sm">
                      {edu.description}
                    </p>
                  </div>
                </motion.div>
              ))}
              
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
