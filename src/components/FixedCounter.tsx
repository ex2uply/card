"use client";

import { useState, useEffect } from "react";
import GlassSurface from "./GlassSurface";
import { weddingData } from "../config/wedding-data";

export default function FixedCounter() {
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

  if (!mounted) return null;

  const formatNumber = (num: number) => num.toString().padStart(2, "0");

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
      <GlassSurface
        width={300}
        height={60}
        borderRadius={30}
        blur={15}
        opacity={0.8}
        brightness={40}
        className="shadow-2xl pointer-events-auto"
      >
        <div className="flex items-center justify-between w-full px-4 text-cream font-display">
          <div className="flex flex-col items-center">
            <span className="text-xl font-bold leading-none">{formatNumber(timeLeft.days)}</span>
            <span className="text-[10px] uppercase tracking-widest text-gold">Days</span>
          </div>
          <span className="text-xl opacity-50 pb-3">:</span>
          <div className="flex flex-col items-center">
            <span className="text-xl font-bold leading-none">{formatNumber(timeLeft.hours)}</span>
            <span className="text-[10px] uppercase tracking-widest text-gold">Hrs</span>
          </div>
          <span className="text-xl opacity-50 pb-3">:</span>
          <div className="flex flex-col items-center">
            <span className="text-xl font-bold leading-none">{formatNumber(timeLeft.minutes)}</span>
            <span className="text-[10px] uppercase tracking-widest text-gold">Min</span>
          </div>
          <span className="text-xl opacity-50 pb-3">:</span>
          <div className="flex flex-col items-center">
            <span className="text-xl font-bold leading-none">{formatNumber(timeLeft.seconds)}</span>
            <span className="text-[10px] uppercase tracking-widest text-gold">Sec</span>
          </div>
        </div>
      </GlassSurface>
    </div>
  );
}
