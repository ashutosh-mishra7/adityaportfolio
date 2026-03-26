import { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for 3D assets and animations
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[99999] bg-[#020617] flex flex-col items-center justify-center p-4"
          >
            <div className="w-16 h-16 border-4 border-slate-800 border-t-primary rounded-full animate-spin mb-6"></div>
            <h2 className="text-xl md:text-2xl font-bold tracking-widest text-primary animate-pulse uppercase">
              Loading Experience
            </h2>
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && (
        <Layout>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </Layout>
      )}
    </>
  );
}

export default App;
