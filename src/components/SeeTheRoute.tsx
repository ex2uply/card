"use client";

import { motion } from "framer-motion";
import { weddingData } from "../config/wedding-data";

export default function SeeTheRoute() {
  return (
    <section className="w-full bg-white text-[#7A1D2D] py-32 flex flex-col items-center justify-center overflow-hidden cursor-pointer relative border-y border-rose-900/5">
      
      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-32 h-32 opacity-10 pointer-events-none">
        <img src="/pack-ornamental-shapes-paisley/63293-OAW0UA-273.jpg" alt="" className="w-full h-full object-cover scale-[1.25] mix-blend-multiply rotate-180" />
      </div>
      <div className="absolute bottom-0 right-0 w-32 h-32 opacity-10 pointer-events-none">
        <img src="/pack-ornamental-shapes-paisley/63293-OAW0UA-273.jpg" alt="" className="w-full h-full object-cover scale-[1.25] mix-blend-multiply" />
      </div>

      <div className="relative z-10 w-full max-w-4xl px-4 flex flex-col items-center">
        <h2 className="font-english text-6xl md:text-7xl text-[#E5989B] mb-12 drop-shadow-sm">
          The Route
        </h2>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="w-full h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(122,29,45,0.15)] relative border-4 border-white group"
        >
          {/* Aesthetic Google Map Iframe (View Only) */}
          <div className="w-full h-full pointer-events-none">
            <iframe 
              src="https://maps.google.com/maps?q=25.582777,85.2135317&t=&z=16&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: "sepia(30%) contrast(100%) hue-rotate(340deg) saturate(80%) opacity(0.8)" }} 
              allowFullScreen={false} 
              loading="lazy"
              className="group-hover:filter-none transition-all duration-1000"
            />
          </div>

          {/* Map Link Overlay Button */}
          <a 
            href={weddingData.events[3].mapsUrl} // Wedding Map Link
            target="_blank" 
            rel="noopener noreferrer"
            className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-[#7A1D2D]/90 backdrop-blur-md text-white px-8 py-4 rounded-full font-body tracking-widest text-xs md:text-sm font-bold uppercase shadow-xl hover:bg-[#E5989B] hover:text-[#4A0A0C] transition-all duration-300 flex items-center gap-3 border border-white/20"
          >
            <span>Open in Maps App</span>
            <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
