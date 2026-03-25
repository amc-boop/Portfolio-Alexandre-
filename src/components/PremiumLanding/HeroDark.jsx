import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValue } from 'framer-motion';

/**
 * HeroDark Section MIS À JOUR
 * 
 * Première section avec fond noir et effet de lampe torche.
 * Ajout d'une image de profil centrée en arrière-plan qui s'éclaire au scroll.
 */

export default function HeroDark({ sectionRef }) {
    const containerRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    // Text opacity brightens as user scrolls
    const textOpacity = useTransform(scrollYProgress, [0, 0.5], [0.4, 1]);
    const textY = useTransform(scrollYProgress, [0, 0.5], [30, 0]);

    // Opacité de l'image liée au scroll (pour l'effet de "mise en lumière")
    const imageOpacity = useTransform(scrollYProgress, [0.2, 0.6], [0, 0.7]); // Commence à apparaître à 20% du scroll, opacité max 0.7

    // Mouse tracking with motion values - ZERO LAG implementation
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Track mouse movement
    useEffect(() => {
        const handleMouseMove = (e) => {
            if (containerRef.current) {
                const rect = containerRef.current.getBoundingClientRect();
                // Calculate mouse position relative to container
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                // Direct update - no setState, no re-render
                mouseX.set(x);
                mouseY.set(y);
            }
        };

        const container = containerRef.current;
        if (container) {
            container.addEventListener('mousemove', handleMouseMove);
        }

        return () => {
            if (container) {
                container.removeEventListener('mousemove', handleMouseMove);
            }
        };
    }, [mouseX, mouseY]);

    // Generate mask CSS based on mouse position
    const maskImage = useTransform(
        [mouseX, mouseY],
        ([x, y]) => `radial-gradient(circle 200px at ${x}px ${y}px, black 0%, transparent 70%)`
    );

    // Background ambient glow
    const ambientGlow = useTransform(
        [mouseX, mouseY],
        ([x, y]) => `radial-gradient(circle 400px at ${x}px ${y}px, rgba(255,255,255,0.08) 0%, transparent 60%)`
    );

    return (
        <section
            ref={(el) => {
                containerRef.current = el;
                if (sectionRef) {
                    sectionRef.current = el;
                }
            }}
            className="min-h-screen w-full relative flex items-center justify-center z-20 overflow-hidden bg-black"
        >

            {/* Image de profil centrée et ronde */}
            <motion.img
                src="/photo-profil.jpg" // L'URL de ton image dans le dossier public
                alt="Photo de profil"
                className="absolute inset-0 m-auto w-60 h-60 rounded-full z-10 select-none pointer-events-none object-cover" // Centrée, ronde, taille w-60 h-60
                style={{ opacity: imageOpacity }} // Liée au scroll
            />

            {/* Content Container - Dark Base Layer */}
            <div className="relative z-30 text-center px-6 max-w-5xl mx-auto">
                {/* Dark/Dim Text (always visible, barely) */}
                <motion.h1
                    className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white/10 leading-tight tracking-tight select-none"
                    style={{
                        opacity: textOpacity,
                        y: textY
                    }}
                >
                    Before today, our health was in the dark.
                </motion.h1>
            </div>

            {/* Spotlight Layer - Reveals bright text */}
            <motion.div
                className="absolute inset-0 z-40 flex items-center justify-center pointer-events-none"
                style={{
                    maskImage: maskImage,
                    WebkitMaskImage: maskImage,
                }}
            >
                <div className="text-center px-6 max-w-5xl mx-auto">
                    {/* Bright Text (revealed by spotlight) */}
                    <motion.h1
                        className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-tight tracking-tight select-none"
                        style={{
                            opacity: textOpacity,
                            y: textY
                        }}
                    >
                        Before today, our health was in the dark.
                    </motion.h1>
                </div>
            </motion.div>

            {/* Custom Cursor Ring */}
            <motion.div
                className="fixed z-50 pointer-events-none"
                style={{
                    left: mouseX,
                    top: mouseY,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
            >
                <div className="w-8 h-8 rounded-full border border-white/40" />
            </motion.div>

            {/* Ambient glow following cursor */}
            <motion.div
                className="absolute inset-0 z-10 pointer-events-none opacity-30"
                style={{
                    background: ambientGlow,
                }}
            />

            {/* Subtle hint to scroll */}
            <motion.div
                className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
            >
                <motion.div
                    className="w-6 h-10 rounded-full border border-white/20 mx-auto flex justify-center pt-2"
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                    <div className="w-1 h-2 bg-white/40 rounded-full" />
                </motion.div>
            </motion.div>
        </section>
    );
}