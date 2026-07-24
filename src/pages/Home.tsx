import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Services } from '@/components/sections/Services';
import { Skills } from '@/components/sections/Skills';
import { Portfolio } from '@/components/sections/Portfolio';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import logo from '@/assets/images/sixtus_tech_hub_logo_1783582131935.jpg';

export function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading screen
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-navy flex flex-col items-center justify-center"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="absolute inset-0 bg-primary/40 blur-2xl rounded-full animate-pulse"></div>
              <img src={logo} alt="Loading..." className="w-24 h-24 rounded-2xl relative z-10 border border-white/20 shadow-2xl" />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-8 text-white font-heading font-bold tracking-widest text-xl flex items-center gap-2"
            >
              SIXTUS<span className="text-primary">TECH</span>HUB
            </motion.div>
            <div className="mt-8 w-48 h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.8, ease: "easeInOut" }}
                className="h-full bg-gradient-to-r from-primary to-accent"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className={loading ? "h-screen overflow-hidden" : ""}>
        <Navbar />
        <main>
          <Hero />
          <About />
          <Services />
          <Skills />
          <Portfolio />
          <Contact />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </>
  );
}
