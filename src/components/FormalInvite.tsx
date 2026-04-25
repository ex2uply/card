"use client";

import { motion } from "framer-motion";
import { weddingData } from "../config/wedding-data";

export default function FormalInvite() {
  return (
    <section className="w-full bg-[#FDFBF7] text-[#4A0A0C] pb-32 pt-24 flex flex-col items-center justify-center px-4 overflow-hidden relative">

      {/* SVG Filter for Uneven Paper Cutout Texture */}
      <svg width="0" height="0" className="absolute pointer-events-none">
        <filter id="roughpaper" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" result="noise" numOctaves="5" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="10" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="flex flex-col items-center text-center max-w-5xl mx-auto relative z-10 p-4 md:p-8 mt-8 w-full"
      >
        {/* The Outer Vibrant Image Card (warped with SVG filter) */}
        <div
          className="absolute inset-0 bg-[#4A0A0C]"
          style={{ filter: "url(#roughpaper)", boxShadow: "0 15px 40px rgba(122,29,45,0.25)" }}
        >
          {/* Full Vibrancy Image! No more washing out! */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/wedding_bg.jpeg"
            alt="Wedding Background"
            className="w-full h-full object-cover opacity-90"
          />
        </div>

        {/* The Inner Elegant Text Card */}
        <div className="relative z-10 flex flex-col items-center bg-[#FDFBF7] px-8 py-16 md:px-16 md:py-20 w-full max-w-4xl shadow-2xl border border-[#E5989B]/40">
          
          {/* Attached decorative corners */}
          <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-[#E5989B]" />
          <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-[#E5989B]" />
          <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-[#E5989B]" />
          <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-[#E5989B]" />

          <h2 className="font-english text-5xl md:text-6xl text-[#B5838D] mb-8 drop-shadow-sm">
            Wedding Invitation
          </h2>

          <p className="font-cormorant italic text-xl md:text-3xl mb-12 text-[#4A0A0C] font-semibold max-w-2xl leading-relaxed">
            We joyfully invite you to share in our happiness as we celebrate the wedding of
          </p>

          <div className="flex flex-col items-center gap-6 md:gap-10 mb-12 w-full">
            <h3 className="font-english text-7xl md:text-9xl text-[#7A1D2D] drop-shadow-sm leading-normal py-4">
              {weddingData.brideName}
            </h3>
            <div className="flex items-center gap-6 my-4 w-full justify-center">
              <div className="w-16 md:w-32 h-[1px] bg-gradient-to-r from-transparent to-[#E5989B]" />
              <span className="font-cormorant italic text-3xl md:text-5xl text-[#B5838D] font-bold">
                &
              </span>
              <div className="w-16 md:w-32 h-[1px] bg-gradient-to-l from-transparent to-[#E5989B]" />
            </div>
            <h3 className="font-english text-7xl md:text-9xl text-[#7A1D2D] drop-shadow-sm leading-normal py-4">
              {weddingData.groomName}
            </h3>
          </div>

          <p className="font-cormorant text-lg md:text-2xl italic text-[#4A0A0C] font-semibold">
            Please join us for the following auspicious occasions
          </p>
        </div>
      </motion.div>
    </section>
  );
}
