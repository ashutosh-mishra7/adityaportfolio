import React from 'react';
import { motion } from 'framer-motion';
import { projectsData } from '../data';
import Tilt from 'react-parallax-tilt';
import { Code, ExternalLink } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-2">Portfolio</h2>
          <h3 className="text-3xl md:text-5xl font-black mb-6">Featured Projects</h3>
          <div className="w-24 h-1 bg-primary/50 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="h-full"
            >
              <Tilt 
                tiltMaxAngleX={10} 
                tiltMaxAngleY={10} 
                scale={1.02} 
                transitionSpeed={2500}
                className="h-full glass-card rounded-3xl overflow-hidden flex flex-col group cursor-pointer shadow-2xl"
              >
                <div className="relative h-48 sm:h-64 overflow-hidden">
                  <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  {project.featured && (
                    <div className="absolute top-4 left-4 z-20 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg backdrop-blur-md">
                      Featured
                    </div>
                  )}
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <h4 className="text-xl font-bold mb-2 dark:text-white text-slate-800 group-hover:text-primary transition-colors">{project.title}</h4>
                  <p className="dark:text-slate-400 text-slate-600 text-sm mb-4 flex-grow line-clamp-3">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.map(tech => (
                      <span key={tech} className="text-xs font-medium px-2.5 py-1 dark:bg-white/10 bg-slate-100 dark:text-slate-200 text-slate-700 rounded-md">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 mt-auto">
                    {project.githubUrl && project.githubUrl !== '#' && (
                      <a 
                        href={project.githubUrl} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center justify-center w-10 h-10 rounded-full dark:bg-white/10 bg-slate-100 dark:hover:bg-white/20 hover:bg-slate-200 dark:text-white text-slate-700 transition-colors"
                      >
                        <Code size={18} />
                      </a>

                      
                    )}
                    {project.liveUrl && project.liveUrl !== '#' && (
                      <a 
                        href={project.liveUrl} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/80 hover:bg-primary text-white transition-colors shadow-[0_0_10px_rgba(59,130,246,0.6)]"
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
