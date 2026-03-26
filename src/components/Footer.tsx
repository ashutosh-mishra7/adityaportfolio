import React from 'react';
import { personalInfo } from '../data';
import { Mail, Camera, MessageCircle } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 border-t dark:border-white/10 border-slate-200 mt-20 relative z-10 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0 text-center md:text-left">
          <span className="text-xl font-bold tracking-tighter text-gradient">{personalInfo.name.split(' ')[0]}.</span>
          <p className="text-sm dark:text-slate-400 text-slate-500 mt-1">Designed & Developed by {personalInfo.name}</p>
        </div>
        
        <div className="flex space-x-6">
          <a href={`mailto:${personalInfo.email}`} className="dark:text-slate-400 text-slate-500 hover:text-primary transition-colors">
            <Mail size={20} />
          </a>
          <a href={`https://wa.me/${personalInfo.whatsapp}?text=${encodeURIComponent(personalInfo.whatsappMessage)}`} target="_blank" rel="noreferrer" className="dark:text-slate-400 text-slate-500 hover:text-green-500 transition-colors">
            <MessageCircle size={20} />
          </a>
          <a href={`https://instagram.com/${personalInfo.instagram}`} target="_blank" rel="noreferrer" className="dark:text-slate-400 text-slate-500 hover:text-pink-500 transition-colors">
            <Camera size={20} />
          </a>
        </div>
        
        <div className="mt-4 md:mt-0 text-sm dark:text-slate-400 text-slate-500">
          &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
