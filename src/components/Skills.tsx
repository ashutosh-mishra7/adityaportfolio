import React from 'react';
import { motion } from 'framer-motion';
import { skillsData } from '../data';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';

const Skills: React.FC = () => {
  const frontendSkills = skillsData.filter(s => s.category === 'Frontend');
  const backendSkills = skillsData.filter(s => s.category === 'Backend' || s.category === 'Database');
  const toolSkills = skillsData.filter(s => s.category === 'Tools' || s.category === 'Other');

  const radarData = skillsData.map(skill => ({
    subject: skill.name,
    A: skill.proficiency,
    fullMark: 100,
  }));

  return (
    <section id="skills" className="py-24 relative dark:bg-white/5 bg-slate-100/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-2">Expertise</h2>
          <h3 className="text-3xl md:text-5xl font-black mb-6">Skills & Analytics</h3>
          <div className="w-24 h-1 bg-primary/50 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Progress Bars */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-12"
          >
            <div>
              <h4 className="text-xl font-bold mb-6 text-gradient inline-block">Frontend</h4>
              <div className="space-y-6">
                {frontendSkills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium dark:text-slate-300 text-slate-700">{skill.name}</span>
                      <span className="dark:text-slate-400 text-slate-500 text-sm">{skill.proficiency}%</span>
                    </div>
                    <div className="h-2 w-full dark:bg-black/40 bg-slate-200 rounded-full overflow-hidden shadow-inner">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.proficiency}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.1 * index }}
                        className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-6 text-gradient inline-block">Backend & Database</h4>
              <div className="space-y-6">
                {backendSkills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium dark:text-slate-300 text-slate-700">{skill.name}</span>
                      <span className="dark:text-slate-400 text-slate-500 text-sm">{skill.proficiency}%</span>
                    </div>
                    <div className="h-2 w-full dark:bg-black/40 bg-slate-200 rounded-full overflow-hidden shadow-inner">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.proficiency}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.1 * index }}
                        className="h-full bg-gradient-to-r from-teal-400 to-emerald-500 rounded-full shadow-[0_0_10px_rgba(20,184,166,0.5)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold mb-6 text-gradient inline-block">Tools & Editing</h4>
              <div className="space-y-6">
                {toolSkills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium dark:text-slate-300 text-slate-700">{skill.name}</span>
                      <span className="dark:text-slate-400 text-slate-500 text-sm">{skill.proficiency}%</span>
                    </div>
                    <div className="h-2 w-full dark:bg-black/40 bg-slate-200 rounded-full overflow-hidden shadow-inner">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.proficiency}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.1 * index }}
                        className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
          </motion.div>

          {/* Radar Chart */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="h-[400px] md:h-[500px] w-full glass-card rounded-3xl p-4 flex justify-center items-center shadow-2xl"
          >
             <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid className="dark:stroke-white/10 stroke-slate-200" />
                <PolarAngleAxis dataKey="subject" tick={{ className: 'dark:fill-white/60 fill-slate-600', fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Proficiency" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.4} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Skills;
