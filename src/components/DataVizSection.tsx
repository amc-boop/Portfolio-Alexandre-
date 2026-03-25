import { motion } from 'framer-motion';

export default function DataVizSection() {
    return (
        <section className="min-h-screen w-full relative bg-[#222222] text-white z-20 overflow-hidden py-24 px-6 md:px-16 flex items-center">

            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Colonne de gauche : Textes */}
                <div className="relative z-30 max-w-md">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true, margin: "-100px" }}
                        className="font-serif text-5xl md:text-6xl leading-tight mb-6"
                    >
                        See what's yet<br />to be seen.
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true, margin: "-100px" }}
                        className="text-gray-400 text-lg font-light leading-relaxed"
                    >
                        MI sorts through millions of variables to find the signal in the noise, spotting patterns, predicting challenges and proposing a path forward with the clarity of a thousand expert minds working in unison.
                    </motion.p>
                </div>

                {/* Colonne de droite : Personnage et Widgets (Data Viz) */}
                <div className="relative h-[600px] flex justify-center items-center w-full mt-12 md:mt-0">

                    {/* Espace réservé pour ton personnage */}
                    <div className="absolute bottom-0 w-[300px] h-[500px] bg-gray-800 rounded-t-full border border-gray-700 overflow-hidden flex items-end justify-center pb-12 z-10 shadow-2xl">
                        <span className="text-gray-500 text-sm font-mono">[Emplacement Personnage]</span>
                    </div>

                    {/* Widget 1 : Température et BPM (Haut Droite) */}
                    <motion.div
                        initial={{ opacity: 0, x: 50, y: -20 }}
                        whileInView={{ opacity: 1, x: 0, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        viewport={{ once: true }}
                        className="absolute top-10 right-0 md:right-10 z-20 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl shadow-xl flex gap-6"
                    >
                        <div>
                            <p className="text-3xl font-light">97°</p>
                            <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest">body</p>
                        </div>
                        <div className="border-l border-white/20 pl-6">
                            <p className="text-3xl font-light">79</p>
                            <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest">BPM</p>
                        </div>
                    </motion.div>

                    {/* Widget 2 : Graphique Omega-3 (Milieu Gauche) */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        viewport={{ once: true }}
                        className="absolute top-1/3 left-0 md:-left-10 z-20 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl shadow-xl w-48"
                    >
                        <p className="text-2xl font-light mb-1">2.1</p>
                        <p className="text-xs text-gray-400 mb-3">Omega-3</p>
                        {/* Faux graphique vectoriel */}
                        <svg className="w-full h-8" viewBox="0 0 100 30" fill="none" stroke="white" strokeWidth="1.5">
                            <path d="M0 25 Q 20 25, 30 15 T 60 20 T 100 5" strokeLinecap="round" strokeLinejoin="round" />
                            <circle cx="100" cy="5" r="2" fill="white" />
                        </svg>
                    </motion.div>

                    {/* Label 1 : Electrolyte pattern */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.9 }}
                        viewport={{ once: true }}
                        className="absolute bottom-1/3 -right-4 md:right-0 z-20 flex items-center gap-3"
                    >
                        <div className="w-2 h-2 bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]" /> {/* Le petit carré sur le corps */}
                        <div className="w-12 h-[1px] bg-white/40" /> {/* La ligne */}
                        <p className="text-xs font-mono tracking-tight text-gray-300 bg-black/50 px-2 py-1 rounded">Electrolyte pattern detected.</p>
                    </motion.div>

                    {/* Label 2 : Hormone imbalance */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 1.2 }}
                        viewport={{ once: true }}
                        className="absolute bottom-1/4 left-10 md:left-20 z-20 flex items-center flex-row-reverse gap-3"
                    >
                        <div className="w-2 h-2 bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
                        <div className="w-16 h-[1px] bg-white/40" />
                        <p className="text-xs font-mono tracking-tight text-gray-300 bg-black/50 px-2 py-1 rounded">Potential hormone imbalance</p>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}