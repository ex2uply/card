"use client";

import { motion } from "framer-motion";

export default function Hero() {

  return (
    <section
      className="relative h-[100dvh] w-full bg-[#FDFBF7] overflow-hidden flex flex-col items-center justify-center"
    >
      {/* Clean White/Cream Background */}
      <motion.div
        className="absolute inset-0 w-full h-[130%] -top-[15%] z-0"
      >
        <div className="absolute inset-0 bg-[#FDFBF7]" />
        
        {/* Colorful Paisley vibrant stencil overlay */}
        <motion.div
          className="absolute inset-0 opacity-[0.1] pointer-events-none overflow-hidden"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/pack-ornamental-shapes-paisley/63293-OAW0UA-273.jpg"
            alt=""
            className="w-full h-full object-cover scale-[1.15] mix-blend-multiply"
            style={{ filter: "hue-rotate(330deg) saturate(2)" }}
          />
        </motion.div>

        {/* Soft colorful vignette to give depth without darkening */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            background: "radial-gradient(circle at center, transparent 0%, rgba(229,152,155,0.2) 100%)",
          }}
        />
      </motion.div>

      {/* Main Content Wrapper (Ganesha + Names) */}
      <motion.div
        className="relative z-20 flex flex-col items-center justify-center text-center px-4 w-full h-full"
      >
        {/* Ganesha Logo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center mb-6 md:mb-12"
        >
          <div className="w-20 h-28 md:w-24 md:h-32 mb-4 drop-shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/ganesha.svg" 
              alt="Ganesha" 
              className="w-full h-full object-contain" 
              style={{ filter: "invert(12%) sepia(65%) saturate(3500%) hue-rotate(335deg) brightness(45%) contrast(130%)" }} 
            />
          </div>
          <span className="font-hindi text-[#4A0A0C] text-2xl md:text-3xl tracking-widest font-bold drop-shadow-sm">
            ॐ श्री गणेशाय नमः ॐ
          </span>
        </motion.div>

        {/* Main Text — ornate calligraphic names */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="font-hindi text-[#7A1D2D] text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-[1.2] tracking-wide"
        >
          अंजना
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex items-center gap-4 my-3"
        >
          <div className="w-12 h-[1px] bg-[#E5989B]" />
          <span className="font-cormorant italic text-[#B5838D] text-xl md:text-2xl tracking-[0.4em] uppercase font-bold">
            weds
          </span>
          <div className="w-12 h-[1px] bg-[#E5989B]" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8, delay: 0.3, ease: "easeOut" }}
          className="font-hindi text-[#7A1D2D] text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-[1.2] tracking-wide"
        >
          सोमेश
        </motion.h1>

        {/* Date teaser */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="font-cormorant tracking-[0.3em] uppercase text-sm md:text-base mt-8 text-[#A87982] font-bold"
        >
          December 9, 2026 · Patna
        </motion.p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-14 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
      >
        <span className="text-xs tracking-widest uppercase opacity-60 font-body text-[#7A1D2D]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#7A1D2D]">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
