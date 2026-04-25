"use client";

import { motion } from "framer-motion";
import { weddingData } from "../config/wedding-data";

export default function CoupleBio() {
  return (
    <section className="w-full bg-[#FDFBF7] text-[#4A0A0C] py-32 flex flex-col items-center justify-center px-4 relative overflow-hidden">
      
      {/* Decorative Mehndi Stencil Component built into the background */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none flex justify-center items-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/illustration-mehndi-ornament (1)/1022.jpg"
          alt=""
          className="w-full h-full object-contain mix-blend-multiply scale-150"
          style={{ filter: "sepia(1) hue-rotate(330deg) saturate(4)" }}
        />
      </div>

      <div className="relative z-10 max-w-5xl w-full flex flex-col items-center">
        <h2 className="font-cormorant tracking-[0.3em] uppercase text-xl md:text-2xl text-[#E5989B] mb-20 font-bold text-center">
          The Couple
        </h2>

        <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24 w-full justify-center">
          {/* Bride Component */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex flex-col items-center text-center group relative w-full max-w-[280px] md:max-w-[320px]"
          >
            {/* Elegant Circular Image Frame */}
            <div className="w-64 h-64 md:w-72 md:h-72 rounded-full overflow-hidden mb-8 border border-[#E5989B]/40 shadow-2xl relative p-2 bg-white/50 backdrop-blur-sm">
              <div className="w-full h-full rounded-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/solo/anjana.jpeg"
                  alt="Bride"
                  className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
            </div>
            
            <h3 className="font-cormorant text-5xl md:text-6xl text-[#7A1D2D] mb-2 z-10">
              {weddingData.brideName}
            </h3>
            <p className="font-cormorant italic text-[#B5838D] text-lg md:text-xl tracking-widest uppercase">
              The Bride
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="hidden md:flex flex-col items-center justify-center pt-10"
          >
            <span className="font-english text-6xl text-[#E5989B] drop-shadow-sm opacity-80">&</span>
          </motion.div>

          {/* Groom Component */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="flex flex-col items-center text-center group relative w-full max-w-[280px] md:max-w-[320px]"
          >
            {/* Elegant Circular Image Frame */}
            <div className="w-64 h-64 md:w-72 md:h-72 rounded-full overflow-hidden mb-8 border border-[#E5989B]/40 shadow-2xl relative p-2 bg-white/50 backdrop-blur-sm">
              <div className="w-full h-full rounded-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/solo/somesh.jpeg"
                  alt="Groom"
                  className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
            </div>

            <h3 className="font-cormorant text-5xl md:text-6xl text-[#7A1D2D] mb-2 z-10">
              {weddingData.groomName}
            </h3>
            <p className="font-cormorant italic text-[#B5838D] text-lg md:text-xl tracking-widest uppercase">
              The Groom
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
