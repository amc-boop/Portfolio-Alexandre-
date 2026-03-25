import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const words = [
  "your body",
  "your mind",
  "doctors",
  "researchers",
  "engineers",
  "practitioners"
];

export default function HeroLight() {
  const [index, setIndex] = useState(0);

  // Ce useEffect gère le changement de mot toutes les 2.5 secondes
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="min-h-screen w-full relative flex items-center justify-center bg-[#eedfcf] z-20 overflow-hidden">
      
      {/* Conteneur principal */}
      <div className="relative z-30 text-center px-6 max-w-5xl mx-auto flex flex-col items-center">
        
        {/* Titre principal */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-black leading-tight tracking-tight mb-6"
        >
          now, there is MI.
        </motion.h2>

        {/* Sous-titre avec le mot dynamique */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-lg sm:text-xl text-gray-700 font-light">
          <span>Medical intelligence for</span>
          
          {/* La "pilule" qui contient le mot changeant */}
          <div className="relative flex items-center justify-center h-12 min-w-[160px] px-5 border border-gray-400 rounded-full overflow-hidden bg-white/30 backdrop-blur-sm">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={index}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -30, opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute whitespace-nowrap"
              >
                {words[index]}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}