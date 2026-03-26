import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data';
import { Mail, Camera, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 relative dark:bg-black/40 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-2">Get In Touch</h2>
          <h3 className="text-4xl md:text-6xl font-black mb-6">Let's Connect</h3>
          <p className="text-lg dark:text-slate-400 text-slate-600 max-w-2xl mx-auto">
            For faster response, connect with me directly using the options below. I'm always open to discussing product design work or partnership opportunities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.a
            href={`mailto:${personalInfo.email}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col items-center p-8 glass-card rounded-3xl hover:-translate-y-2 transition-transform hover:border-blue-500/50 group"
          >
            <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
              <Mail className="text-blue-500" size={32} />
            </div>
            <h4 className="font-bold text-xl mb-2 dark:text-white text-slate-800">Email</h4>
            <span className="text-sm dark:text-slate-400 text-slate-500">{personalInfo.email}</span>
          </motion.a>

          <motion.a
            href={`https://wa.me/${personalInfo.whatsapp}?text=${encodeURIComponent(personalInfo.whatsappMessage)}`}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col items-center p-8 glass-card rounded-3xl hover:-translate-y-2 transition-transform hover:border-green-500/50 group"
          >
            <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mb-4 group-hover:bg-green-500/20 transition-colors">
              <MessageCircle className="text-green-500" size={32} />
            </div>
            <h4 className="font-bold text-xl mb-2 dark:text-white text-slate-800">WhatsApp</h4>
            <span className="text-sm dark:text-slate-400 text-slate-500">Direct Message</span>
          </motion.a>

          <motion.a
            href={`https://instagram.com/${personalInfo.instagram}`}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col items-center p-8 glass-card rounded-3xl hover:-translate-y-2 transition-transform hover:border-pink-500/50 group"
          >
            <div className="w-16 h-16 rounded-full bg-pink-500/10 flex items-center justify-center mb-4 group-hover:bg-pink-500/20 transition-colors">
              <Camera className="text-pink-500" size={32} />
            </div>
            <h4 className="font-bold text-xl mb-2 dark:text-white text-slate-800">Instagram</h4>
            <span className="text-sm dark:text-slate-400 text-slate-500">@{personalInfo.instagram}</span>
          </motion.a>
        </div>

      </div>
    </section>
  );
};

export default Contact;
