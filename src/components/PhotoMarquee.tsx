"use client";

import { motion } from "framer-motion";
import { weddingData } from "../config/wedding-data";

export default function PhotoMarquee() {
  // Using colored placeholders with initials as requested
  const itemsRow1 = Array.from({ length: 6 }).map((_, i) => (
    <div key={`r1-${i}`} className="w-64 h-80 md:w-80 md:h-96 shrink-0 bg-[#8b7a9c] rounded-lg mx-2 flex flex-col items-center justify-center border border-white/10 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent"></div>
      <span className="font-display text-4xl text-cream/40 z-10">{i % 2 === 0 ? weddingData.groomName[0] : weddingData.brideName[0]}</span>
    </div>
  ));

  const itemsRow2 = Array.from({ length: 6 }).map((_, i) => (
    <div key={`r2-${i}`} className="w-64 h-80 md:w-80 md:h-96 shrink-0 bg-[#6a5b7c] rounded-lg mx-2 flex flex-col items-center justify-center border border-white/10 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-bl from-black/20 to-transparent"></div>
      <span className="font-display text-4xl text-cream/40 z-10">{i % 2 === 0 ? weddingData.brideName[0] : weddingData.groomName[0]}</span>
    </div>
  ));

  // Duplicate items for seamless loop
  const marqueeItems1 = [...itemsRow1, ...itemsRow1];
  const marqueeItems2 = [...itemsRow2, ...itemsRow2];

  return (
    <div className="w-full mt-16 overflow-hidden flex flex-col gap-4 py-10 rotate-[-2deg] scale-110">
      {/* Row 1: Left scrolling */}
      <div className="w-full flex overflow-hidden">
        <motion.div
          className="flex whitespace-nowrap"
          style={{ "--duration": "30s" } as React.CSSProperties}
          animate={{ x: [0, "-50%"] }}
          transition={{ ease: "linear", duration: 30, repeat: Infinity }}
        >
          {marqueeItems1}
        </motion.div>
      </div>

      {/* Row 2: Right scrolling */}
      <div className="w-full flex overflow-hidden">
        <motion.div
          className="flex whitespace-nowrap"
          style={{ "--duration": "35s" } as React.CSSProperties}
          animate={{ x: ["-50%", 0] }}
          transition={{ ease: "linear", duration: 35, repeat: Infinity }}
        >
          {marqueeItems2}
        </motion.div>
      </div>
    </div>
  );
}
