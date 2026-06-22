"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { weddingData } from "../config/wedding-data";

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const targetDate = new Date(weddingData.weddingDate).getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatNumber = (num: number) => num.toString().padStart(2, "0");

  if (!mounted) return null;

  return (
    <div className="fixed bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-[100] pointer-events-none">
      <motion.div 
        initial={{ opacity: 0, y: 30, scale: 0.8, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        transition={{ type: "spring", stiffness: 350, damping: 25 }}
        className="pointer-events-auto bg-[#2b181a] border border-[#E5989B]/40 shadow-[0_8px_32px_rgba(74,10,12,0.5)] rounded-full px-6 md:px-8 py-3 flex items-center justify-center"
      >
        <div className="flex items-center gap-2 md:gap-3 text-[#FDFBF7] font-display font-bold">
          <div className="flex flex-col items-center">
            <span className="text-base md:text-lg leading-none">{formatNumber(timeLeft.days)}</span>
            <span className="text-[8px] md:text-[9px] uppercase tracking-widest opacity-60">Days</span>
          </div>
          <span className="opacity-30 pb-3">:</span>
          <div className="flex flex-col items-center">
            <span className="text-base md:text-lg leading-none">{formatNumber(timeLeft.hours)}</span>
            <span className="text-[8px] md:text-[9px] uppercase tracking-widest opacity-60">Hrs</span>
          </div>
          <span className="opacity-30 pb-3">:</span>
          <div className="flex flex-col items-center">
            <span className="text-base md:text-lg leading-none">{formatNumber(timeLeft.minutes)}</span>
            <span className="text-[8px] md:text-[9px] uppercase tracking-widest opacity-60">Min</span>
          </div>
          <span className="opacity-30 pb-3">:</span>
          <div className="flex flex-col items-center">
            <span className="text-base md:text-lg leading-none">{formatNumber(timeLeft.seconds)}</span>
            <span className="text-[8px] md:text-[9px] uppercase tracking-widest opacity-60">Sec</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
