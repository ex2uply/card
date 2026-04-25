"use client";

import { motion } from "framer-motion";
import { weddingData } from "../config/wedding-data";

export default function RSVP() {
  const messageAttending = encodeURIComponent(`Hello! We would love to attend the wedding celebrations of ${weddingData.groomName} & ${weddingData.brideName}.`);
  const messageNotAttending = encodeURIComponent(`Hello, unfortunately we will not be able to attend the wedding celebrations of ${weddingData.groomName} & ${weddingData.brideName}, but sending our best wishes!`);

  return (
    <section className="w-full bg-[#FDFBF7] text-[#4A0A0C] py-32 flex flex-col items-center justify-center px-4 relative overflow-hidden">
      
      {/* Decorative center mandala background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex justify-center items-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/happy-diwali-festival-banner-design-with-flowers-vector/14425.jpg"
          alt=""
          className="w-full h-full object-cover mix-blend-multiply"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="flex flex-col items-center text-center w-full max-w-xl relative z-10 bg-white p-12 md:p-16 rounded-3xl shadow-[0_20px_50px_rgba(122,29,45,0.08)] border border-[#E5989B]/30"
      >
        <h2 className="font-hindi text-5xl md:text-7xl mb-12 font-bold text-[#E5989B] drop-shadow-sm">
          कृपया RSVP करें
        </h2>

        <div className="flex flex-col gap-6 w-full">
          <a
            href={`https://wa.me/${weddingData.whatsappNumber}?text=${messageAttending}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-gradient-to-r from-[#E5989B] to-[#B5838D] text-white py-4 px-8 rounded-full font-cormorant font-bold text-xl tracking-widest uppercase hover:shadow-[0_10px_30px_rgba(229,152,155,0.4)] hover:-translate-y-1 transition-all flex items-center justify-center gap-3 shadow-[0_5px_15px_rgba(229,152,155,0.3)]"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Yes, we&apos;ll be there!
          </a>

          <a
            href={`https://wa.me/${weddingData.whatsappNumber}?text=${messageNotAttending}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-[#FDFBF7] border-2 border-[#E5989B]/50 text-[#7A1D2D] py-4 px-8 rounded-full font-cormorant font-bold text-xl tracking-widest uppercase hover:bg-rose-50 transition-all hover:-translate-y-1"
          >
            I cannot attend
          </a>
        </div>
      </motion.div>
    </section>
  );
}
