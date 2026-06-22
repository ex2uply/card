"use client";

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

      <div className="flex flex-col items-center text-center max-w-5xl mx-auto relative z-10 p-4 md:p-8 mt-8 w-full">
        {/* The Outer Vibrant Image Card (warped with SVG filter) */}
        <div
          className="absolute inset-0 bg-[#4A0A0C]"
          style={{ filter: "url(#roughpaper)", boxShadow: "0 15px 40px rgba(122,29,45,0.25)" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/wedding_bg.jpeg"
            alt="Wedding Background"
            className="w-full h-full object-cover opacity-90"
          />
        </div>

        {/* The Inner Elegant Text Card */}
        <div className="relative z-10 flex flex-col items-center bg-[#FDFBF7] px-8 py-16 md:px-16 md:py-20 w-full max-w-4xl shadow-2xl border border-[#E5989B]/40 overflow-hidden">

          {/* ── Watercolor Stroke Background ── */}
          <div className="absolute inset-0 pointer-events-none flex justify-center items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/watercolor-bg.jpg"
              alt=""
              className="w-[120%] h-[120%] object-cover opacity-[0.12] mix-blend-multiply"
              style={{ filter: "saturate(1.8) hue-rotate(-10deg)" }}
            />
          </div>

          {/* ── Mehndi Ornament Overlay ── */}
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none flex justify-center items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/illustration-mehndi-ornament (1)/1022.jpg"
              alt=""
              className="w-full h-full object-contain mix-blend-multiply scale-150"
              style={{ filter: "sepia(1) hue-rotate(330deg) saturate(4)" }}
            />
          </div>

          {/* Attached decorative corners */}
          <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-[#E5989B]" />
          <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-[#E5989B]" />
          <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-[#E5989B]" />
          <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-[#E5989B]" />

          {/* Ganesh Vandana */}
          <span className="text-[#4A0A0C] text-2xl md:text-3xl tracking-widest font-bold drop-shadow-sm mb-4 z-10" style={{ fontFamily: "var(--font-tiro), 'KrutiDev', sans-serif" }}>
            ॐ श्री गणेशाय नमः ॐ
          </span>

          {/* Ganesha Logo */}
          <div className="w-16 h-24 md:w-20 md:h-28 mb-6 drop-shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/ganesha.svg"
              alt="Ganesha"
              className="w-full h-full object-contain"
              style={{ filter: "invert(12%) sepia(65%) saturate(3500%) hue-rotate(335deg) brightness(45%) contrast(130%)" }}
            />
          </div>

          <h2 className="font-cinzel tracking-[0.2em] text-4xl md:text-5xl text-[#880E4F] mb-8 drop-shadow-md z-10 uppercase font-bold">
            Wedding Invitation
          </h2>

          <div className="flex flex-col items-center gap-5 mb-14 text-center z-10 w-full max-w-2xl">
            <h3 className="font-cormorant italic text-2xl md:text-3xl text-[#C9873A] tracking-[0.1em] font-medium">
              Finally, It&apos;s Happening!!
            </h3>
            <h4 className="font-cormorant italic text-3xl md:text-4xl lg:text-6xl text-[#7A1D2D] leading-snug font-light">
              The wait is over, <br className="hidden md:block" />we are tying the knot
            </h4>
          </div>

          <h5 className="tracking-[0.3em] uppercase text-xl md:text-2xl text-[#E5989B] mb-8 font-bold text-center z-10" style={{ fontFamily: "'MonsieurLaDoulaise', cursive", letterSpacing: "0.15em", textTransform: "none", fontSize: "2rem" }}>
            ~ The Couple ~
          </h5>

          <div className="flex flex-col items-center gap-4 md:gap-8 w-full z-10">
            <h3 className="text-6xl md:text-8xl text-[#7A1D2D] drop-shadow-sm leading-normal py-2" style={{ fontFamily: "'Allura', regular" }}>
              {weddingData.brideName}
            </h3>
            <div className="flex items-center gap-6 my-2 w-full justify-center">
              <span className="text-6xl text-[#E5989B] drop-shadow-sm opacity-80" style={{ fontFamily: "'MonsieurLaDoulaise', cursive" }}>&amp;</span>
            </div>
            <h3 className="text-6xl md:text-8xl text-[#7A1D2D] drop-shadow-sm leading-normal py-2" style={{ fontFamily: "'Allura', regular" }}>
              {weddingData.groomName}
            </h3>
          </div>

          <p className="font-cormorant italic text-xl md:text-2xl mt-12 mb-6 text-[#4A0A0C] font-semibold text-center z-10 max-w-2xl">
            joyfully invite you to share in our happiness
          </p>
        </div>
      </div>
    </section>
  );
}
