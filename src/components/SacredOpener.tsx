"use client";

import { motion } from "framer-motion";
import { weddingData } from "../config/wedding-data";

export default function SacredOpener() {
  return (
    <section className="w-full bg-[#FDFBF7] text-[#4A0A0C] py-24 flex flex-col items-center justify-center px-4 relative overflow-hidden">
      
      {/* Vibrant Mehndi ornamental component placed in the corner */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] opacity-20 pointer-events-none transform translate-x-10 -translate-y-10 rotate-12">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/illustration-mehndi-ornament (1)/1022.jpg"
          alt=""
          className="w-full h-full object-contain mix-blend-multiply"
          style={{ filter: "hue-rotate(330deg) saturate(3)" }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="flex flex-col items-center text-center max-w-2xl mx-auto relative z-10"
      >
        {/* Decorative divider */}
        <div className="flex items-center justify-center gap-4 mb-12 w-full">
          <div className="w-24 h-[1px] bg-[#E5989B]" />
          <div className="w-2 h-2 rotate-45 bg-[#E5989B]" />
          <div className="w-24 h-[1px] bg-[#E5989B]" />
        </div>

        {/* Family Blessings presented as colorful cards */}
        <div className="flex flex-col md:flex-row items-stretch justify-center gap-6 w-full mt-4">
          {weddingData.familyBlessings.map((blessing, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="flex-1 bg-white border border-[#E5989B]/30 shadow-xl rounded-xl p-8 flex flex-col items-center text-center relative overflow-hidden"
            >
              {/* Card stencil accent */}
              <div className="absolute -bottom-8 -right-8 w-32 h-32 opacity-10 rotate-45 pointer-events-none">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/illustration-mehndi-ornament/775.jpg" alt="" className="w-full h-full object-cover mix-blend-multiply" />
              </div>
              
              <p className="font-cormorant tracking-[0.3em] uppercase text-sm md:text-base text-[#B5838D] font-bold mb-3 z-10">
                {blessing.relation}
              </p>
              <p className="font-display text-2xl md:text-3xl text-[#7A1D2D] font-medium tracking-wide z-10">
                {blessing.names}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
