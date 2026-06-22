"use client";

import { motion } from "framer-motion";

export default function OurStory() {
  return (
    <section className="w-full relative py-20 md:py-32 flex flex-col items-center justify-center px-4 overflow-hidden min-h-[80vh]">

      {/* SVG Filter for Uneven Paper Cutout Texture */}
      <svg width="0" height="0" className="absolute pointer-events-none">
        <filter id="storypaper" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" result="noise" numOctaves="5" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="8" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      {/* Background Image */}
      <div className="absolute inset-0 z-0 bg-[#2b181a]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/story_bg.jpeg"
          alt="Love Aesthetic"
          className="w-full h-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#4A0A0C]/20 to-black/60 mix-blend-multiply" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="relative z-10 w-full max-w-2xl mx-auto"
      >
        {/* Paper Cutout Card */}
        <div
          className="relative bg-[#FDFBF7] p-10 md:p-14 text-center text-[#4A0A0C] shadow-2xl"
          style={{ filter: "url(#storypaper)" }}
        >
          {/* Paper Texture Noise Overlay */}
          <div
            className="absolute inset-0 opacity-[0.4] mix-blend-multiply pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            }}
          />

          <h2 className="font-english text-6xl md:text-7xl text-[#7A1D2D] mb-8 drop-shadow-sm relative z-10">
            Our Story
          </h2>

          <div className="font-cormorant text-xl md:text-3xl leading-loose font-semibold flex flex-col gap-6 drop-shadow-sm relative z-10">
            <p className="italic text-[#7A1D2D]">
              Same city. Same roots. Same memories.
            </p>
            <p className="tracking-widest uppercase text-lg md:text-xl text-[#B5838D]">
              Two Biharis.
            </p>
            <p className="italic text-[#7A1D2D]">
              Different cubicles.
            </p>
            <p>
              One Bangalore WhatsApp chat later...
            </p>
            <p className="flex flex-col items-center gap-2">
              <span className="italic text-[#7A1D2D]">a nine-year friendship asked,</span>
              <span className="font-english text-5xl md:text-6xl text-[#E5989B] tracking-wider mt-4 drop-shadow-sm inline-block">
                &quot;ab shaadi karein?&quot;
              </span>
            </p>
            <p className="mt-8 text-[#4A0A0C] font-bold text-sm md:text-lg tracking-[0.2em] uppercase border-t border-[#E5989B]/30 pt-8 text-center">
              And just like that, life gave us our own Vivah moment. ❤️
            </p>
          </div>

        </div>
      </motion.div>
    </section>
  );
}
