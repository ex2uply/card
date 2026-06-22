"use client";

import { weddingData } from "../config/wedding-data";

export default function SaveTheDate() {
  return (
    <section className="w-full text-[#4A0A0C] relative overflow-hidden min-h-screen flex flex-col">

      {/* ── FULL BACKGROUND ── */}
      <div className="absolute inset-0 z-0 bg-[#FDFBF7]" />

      {/* Mehndi ornament — large centred watermark */}
      <div className="absolute inset-0 z-[1] flex items-center justify-center pointer-events-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/vector-illustration-mehndi-ornament-traditional-indian-style-ornamental-floral-elements-henna-tattoo (1)/637.jpg"
          alt=""
          className="w-[90%] max-w-3xl object-contain opacity-[0.08] mix-blend-multiply"
          style={{ filter: "brightness(1.1) contrast(1.2) sepia(1) hue-rotate(330deg) saturate(5)" }}
        />
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="flex flex-col items-center text-center relative z-10 w-full max-w-5xl mx-auto px-4 pb-20 pt-16 flex-1">
        {/* Tag line */}
        <p className="font-cinzel text-xs md:text-sm tracking-[0.4em] text-[#C9873A] uppercase mb-3 font-semibold">
          Save the Date
        </p>

        {/* Title */}
        <h2 className="font-display text-3xl md:text-5xl text-[#7A1D2D] font-bold mb-2 leading-tight">
          Book Your Tickets to Patna
        </h2>

        {/* Date pill */}
        <div className="flex items-center gap-4 my-4">
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-[#C9873A]" />
          <span className="font-cinzel text-base md:text-xl tracking-[0.25em] text-[#C9873A] font-bold uppercase">
            9th December 2026
          </span>
          <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-[#C9873A]" />
        </div>

        <p className="font-cormorant italic text-lg md:text-2xl text-[#4A0A0C]/80 font-semibold mb-14 max-w-xl">
          We joyfully invite you to our……
        </p>

        {/* ── SIDE-BY-SIDE PORTRAIT POSTCARDS ── */}
        <div className="flex flex-col md:flex-row items-start justify-center gap-8 md:gap-14 w-full mb-14">

          {/* Bride Postcard */}
          <div className="flex flex-col items-center gap-3 mx-auto">
            <div
              className="relative bg-white p-3 pb-12 shadow-[0_8px_30px_rgba(0,0,0,0.15)] border border-[#e8e0d6]"
              style={{ transform: "rotate(-2deg)", width: "220px" }}
            >
              <div className="w-full aspect-[3/4] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/solo/anjana.jpeg"
                  alt="Anjana"
                  className="w-full h-full object-cover object-center"
                  style={{ filter: "sepia(0.08) saturate(1.1)" }}
                />
              </div>
              {/* Name inside bottom border */}
              <div className="absolute bottom-0 left-0 right-0 h-10 flex items-center justify-center">
                <h3 className="text-2xl text-[#7A1D2D] leading-none" style={{ fontFamily: "'Allura', cursive" }}>
                  {weddingData.brideName}
                </h3>
              </div>
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-14 h-5 bg-[#f5edd6]/80 backdrop-blur-sm border border-[#e0d8c8]/50 rotate-1" />
            </div>
            <p className="font-cormorant text-[#C9873A] tracking-[0.05em] text-[11px] md:text-xs uppercase font-bold text-center max-w-[220px] leading-snug" style={{ transform: "rotate(-2deg)" }}>
              D/O Ajay Kumar, Deputy Secretary (Retd.) &amp; Minu Kumari
            </p>
          </div>

          {/* Ampersand */}
          <div className="flex items-center justify-center self-center">
            <span className="text-5xl md:text-7xl text-[#E5989B] drop-shadow-sm opacity-90" style={{ fontFamily: "'MonsieurLaDoulaise', cursive" }}>&amp;</span>
          </div>

          {/* Groom Postcard */}
          <div className="flex flex-col items-center gap-3 mx-auto">
            <div
              className="relative bg-white p-3 pb-12 shadow-[0_8px_30px_rgba(0,0,0,0.15)] border border-[#e8e0d6]"
              style={{ transform: "rotate(2deg)", width: "220px" }}
            >
              <div className="w-full aspect-[3/4] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/solo/somesh.jpeg"
                  alt="Somesh"
                  className="w-full h-full object-cover object-top"
                  style={{ filter: "sepia(0.08) saturate(1.1)" }}
                />
              </div>
              {/* Name inside bottom border */}
              <div className="absolute bottom-0 left-0 right-0 h-10 flex items-center justify-center">
                <h3 className="text-2xl text-[#7A1D2D] leading-none" style={{ fontFamily: "'Allura', cursive" }}>
                  {weddingData.groomName}
                </h3>
              </div>
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-14 h-5 bg-[#f5edd6]/80 backdrop-blur-sm border border-[#e0d8c8]/50 -rotate-1" />
            </div>
            <p className="font-cormorant text-[#C9873A] tracking-[0.05em] text-[11px] md:text-xs uppercase font-bold text-center max-w-[220px] leading-snug" style={{ transform: "rotate(2deg)" }}>
              S/O Surya Mani, DSP (Retd.) &amp; Sunita Devi
            </p>
          </div>
        </div>

        {/* Thin ornamental divider */}
        <div className="flex items-center gap-4 w-full max-w-lg mb-8">
          <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent to-[#E5989B]" />
          <span className="text-[#E5989B] text-lg">✦</span>
          <div className="flex-1 h-[1px] bg-gradient-to-l from-transparent to-[#E5989B]" />
        </div>



        {/* Formal invite note */}
        <p className="font-display italic text-base md:text-xl text-[#B5838D] font-medium tracking-wide">
          Formal Invitation to follow
        </p>

      </div>

    </section>
  );
}
