"use client";

import { motion } from "framer-motion";
import { weddingData } from "../config/wedding-data";

export default function FollowAction() {
  return (
    <section className="relative w-full h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-white">
      
      {/* Decorative Mehndi Stencil Component built into the background */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none flex justify-center items-center transform -scale-y-100">
        <img
          src="/vector-illustration-mehndi-ornament-traditional-indian-style-ornamental-floral-elements-henna-tattoo/636.jpg"
          alt=""
          className="w-full h-full object-cover mix-blend-multiply"
        />
      </div>

      <motion.a
        href={weddingData.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 flex flex-col items-center gap-6 group cursor-pointer bg-[#FDFBF7] py-16 px-12 md:px-32 rounded-full border border-rose-100 shadow-[0_20px_50px_rgba(122,29,45,0.05)] hover:shadow-[0_20px_50px_rgba(122,29,45,0.12)] transition-shadow"
      >
        <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 p-[3px] shadow-lg group-hover:scale-110 transition-transform duration-300">
          <div className="w-full h-full bg-white rounded-full flex items-center justify-center text-[#7A1D2D]">
            <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
            </svg>
          </div>
        </div>
        <h2 className="font-cormorant tracking-[0.2em] uppercase text-3xl md:text-5xl text-[#7A1D2D] font-bold">
          Follow the action
        </h2>
        <p className="font-body text-[#B5838D] text-sm tracking-widest uppercase font-bold">
          Click to open our Instagram page
        </p>
      </motion.a>
    </section>
  );
}
