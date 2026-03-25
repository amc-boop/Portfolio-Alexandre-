import { motion } from 'framer-motion';

export default function AiSection() {
  // Voici les 4 boutons qui vont se placer sur le cercle
  const pills = [
    { label: "Personalized", position: "top-[15%] left-[5%] md:left-[-5%]" },
    { label: "Preventive", position: "top-[15%] right-[5%] md:right-[-5%]" },
    { label: "Participatory", position: "bottom-[25%] left-[0%] md:left-[-15%]" },
    { label: "Predictive", position: "bottom-[25%] right-[0%] md:right-[-15%]" },
  ];

  return (
    <section className="min-h-screen w-full relative bg-white z-20 overflow-hidden flex flex-col items-center pt-24">
      
      {/* En-tête : Titre centré et Bouton Toggle à droite */}
      <div className="absolute top-8 w-full px-6 md:px-12 flex justify-between items-start z-30">
        
        {/* Div vide pour équilibrer l'espace à gauche */}
        <div className="hidden md:block w-24"></div> 
        
        {/* Titre avec le "for" en italique */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="font-serif text-5xl md:text-6xl text-black text-center"
        >
          AI <span className="italic font-light">for</span> humans
        </motion.h2>
        
        {/* Faux bouton "Switch" en haut à droite */}
        <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-full border border-gray-200 shadow-sm">
          <span className="text-sm font-medium text-black">MI</span>
          <div className="w-11 h-6 bg-black rounded-full flex items-center px-1 cursor-pointer">
            <motion.div className="w-4 h-4 bg-white rounded-full ml-5" /> {/* Le point blanc du switch */}
          </div>
        </div>
      </div>

      {/* Zone Graphique Centrale (Le cercle et les boutons) */}
      <div className="relative mt-20 md:mt-32 w-full max-w-3xl aspect-square flex items-center justify-center">
        
        {/* Le grand cercle très fin en arrière-plan */}
        <div className="absolute inset-12 md:inset-16 border-[1px] border-gray-200 rounded-full" />
        
        {/* Espace réservé pour ton personnage (Image/Vidéo à rajouter plus tard) */}
        <div className="absolute bottom-0 w-[280px] h-[400px] bg-gray-50 rounded-t-full border border-gray-200 overflow-hidden flex items-end justify-center pb-12 z-10 shadow-inner">
          <span className="text-gray-400 text-sm font-mono">[Emplacement Personnage]</span>
        </div>

        {/* Les 4 Boutons "Pilules" avec animation au survol */}
        {pills.map((pill, idx) => (
          <motion.button
            key={idx}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ 
              scale: 1.05, 
              backgroundColor: "#ffffff", 
              color: "#000000" 
            }}
            className={`absolute ${pill.position} z-20 bg-black text-white border border-black px-6 py-2.5 rounded-full text-sm font-medium tracking-wide transition-colors duration-200 cursor-default`}
          >
            {pill.label}
          </motion.button>
        ))}
        
      </div>
    </section>
  );
}