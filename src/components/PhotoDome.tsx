"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const Masonry = dynamic(() => import("./Masonry"), { ssr: false });

/* Wedding celebration images mapped to Masonry layout data */
const masonryItems = [
  { id: "1", img: "/images/img_new.jpg", height: 750 },
  { id: "2", img: "/images/IMG_2968.JPG", height: 800 },
  { id: "3", img: "/images/IMG_8799.jpg", height: 600 },
  { id: "4", img: "/images/img_3.jpeg", height: 1000 },
  { id: "5", img: "/images/img_4.jpeg", height: 500 },
  { id: "6", img: "/images/img_5.jpeg", height: 900 },
  { id: "7", img: "/images/img_6.jpeg", height: 750 },
  { id: "8", img: "/images/img_8.jpeg", height: 850 },
];

export default function PhotoDome() {
  return (
    <section className="w-full bg-[#2b181a] relative overflow-hidden pb-24 pt-24 border-t border-[#E5989B]/10 shadow-[inset_0_20px_50px_rgba(0,0,0,0.3)]">
      
      {/* Subtle Noise Texture for premium feel */}
      <div 
        className="absolute inset-0 opacity-[0.15] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center pb-16 relative z-10"
      >
        <h2 className="font-english text-6xl md:text-7xl text-[#E5989B] mb-2 drop-shadow-sm">
          Gallery
        </h2>
        <p className="font-hindi text-[#FDFBF7]/80 text-xl md:text-2xl font-bold tracking-widest mt-4 drop-shadow-md">
          शुभ स्मृतियाँ
        </p>
      </motion.div>

      {/* Masonry Layout */}
      <div className="w-full min-h-[60vh] max-w-7xl mx-auto px-4 relative z-10">
        <Masonry
          items={masonryItems}
          ease="power3.out"
          duration={0.6}
          stagger={0.05}
          animateFrom="bottom"
          scaleOnHover={true}
          hoverScale={0.95}
          blurToFocus={true}
          colorShiftOnHover={false}
        />
      </div>
    </section>
  );
}
