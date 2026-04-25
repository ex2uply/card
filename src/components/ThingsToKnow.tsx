"use client";

import { motion } from "framer-motion";

export default function ThingsToKnow() {
  return (
    <section className="w-full bg-[#FDFBF7] text-[#4A0A0C] py-32 px-4 relative overflow-hidden">
      
      {/* Decorative center mandala */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-[0.03] pointer-events-none">
        <img src="/happy-diwali-festival-banner-design-with-flowers-vector/14425.jpg" alt="" className="w-full h-full object-contain mix-blend-multiply" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-cormorant tracking-[0.3em] uppercase text-2xl md:text-3xl text-[#E5989B] mb-16 text-center font-bold"
        >
          Things to Know
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-white border border-[#E5989B]/30 shadow-[0_15px_40px_rgba(122,29,45,0.06)] p-10 rounded-2xl flex flex-col items-center text-center relative overflow-hidden group"
          >
            <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mb-6 text-2xl group-hover:scale-110 transition-transform">📍</div>
            <h3 className="font-display text-2xl uppercase tracking-wider mb-4 text-[#7A1D2D] font-bold">Hashtag</h3>
            <p className="font-body text-[#4A0A0C]/80 leading-relaxed text-base">
              While posting photos on social media please use the hashtag - <span className="font-bold text-[#E5989B]">#abikan</span>
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="bg-white border border-[#E5989B]/30 shadow-[0_15px_40px_rgba(122,29,45,0.06)] p-10 rounded-2xl flex flex-col items-center text-center relative overflow-hidden group"
          >
            <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mb-6 text-2xl group-hover:scale-110 transition-transform">🌤</div>
            <h3 className="font-display text-2xl uppercase tracking-wider mb-4 text-[#7A1D2D] font-bold">Weather</h3>
            <p className="font-body text-[#4A0A0C]/80 leading-relaxed text-base">
              It will be mostly sunny with temperature reaching up to <span className="font-bold text-[#E5989B]">26 degrees</span> at the venue.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="bg-white border border-[#E5989B]/30 shadow-[0_15px_40px_rgba(122,29,45,0.06)] p-10 rounded-2xl flex flex-col items-center text-center relative overflow-hidden group"
          >
            <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mb-6 text-2xl group-hover:scale-110 transition-transform">👔</div>
            <h3 className="font-display text-2xl uppercase tracking-wider mb-4 text-[#7A1D2D] font-bold">Staff</h3>
            <p className="font-body text-[#4A0A0C]/80 leading-relaxed text-base">
              We recommend the nearby hotel called Sheela Bhawan near the venue for the staff members.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -5 }}
            className="bg-white border border-[#E5989B]/30 shadow-[0_15px_40px_rgba(122,29,45,0.06)] p-10 rounded-2xl flex flex-col items-center text-center relative overflow-hidden group"
          >
            <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mb-6 text-2xl group-hover:scale-110 transition-transform">🚗</div>
            <h3 className="font-display text-2xl uppercase tracking-wider mb-4 text-[#7A1D2D] font-bold">Parking</h3>
            <p className="font-body text-[#4A0A0C]/80 leading-relaxed text-base">
              Valet parking for all our guests will be available at the venue.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
