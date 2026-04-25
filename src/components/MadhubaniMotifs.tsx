"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

// Fish motif in Madhubani style
const FishMotif = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-60">
    <path d="M10 50 C 30 20, 70 20, 90 50 C 70 80, 30 80, 10 50 Z" stroke="#C9A84C" strokeWidth="2" />
    <path d="M90 50 L 100 40 L 100 60 Z" stroke="#C9A84C" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="30" cy="45" r="4" fill="#C9A84C" />
    <path d="M40 35 Q 50 45 40 55" stroke="#C9A84C" strokeWidth="1.5" />
    <path d="M55 35 Q 65 45 55 55" stroke="#C9A84C" strokeWidth="1.5" />
    <path d="M70 35 Q 80 45 70 55" stroke="#C9A84C" strokeWidth="1.5" />
  </svg>
);

// Lotus motif in Madhubani style
const LotusMotif = () => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-60">
    <path d="M50 80 C 50 80, 20 60, 30 30 C 40 50, 50 80, 50 80 Z" stroke="#C9A84C" strokeWidth="2" />
    <path d="M50 80 C 50 80, 80 60, 70 30 C 60 50, 50 80, 50 80 Z" stroke="#C9A84C" strokeWidth="2" />
    <path d="M50 80 C 50 80, 35 40, 50 20 C 65 40, 50 80, 50 80 Z" stroke="#C9A84C" strokeWidth="2" />
    <path d="M50 80 L 50 95" stroke="#C9A84C" strokeWidth="2" />
    <path d="M30 90 Q 50 95 70 90" stroke="#C9A84C" strokeWidth="2" fill="none" />
  </svg>
);

const motifs = [FishMotif, LotusMotif];

interface MadhubaniMotifsProps {
  scrollYProgress: MotionValue<number>;
}

export default function MadhubaniMotifs({ scrollYProgress }: MadhubaniMotifsProps) {
  const [elements, setElements] = useState<Array<{id: number, left: string, size: number, delay: number, duration: number, Component: React.ElementType}>>([]);
  const yOffset = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);

  useEffect(() => {
    // Generate random elements on client side to avoid hydration mismatch
    const generated = Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 90 + 5}%`,
      size: Math.random() * 40 + 30, // 30px to 70px
      delay: Math.random() * 5,
      duration: Math.random() * 8 + 10, // 10s to 18s
      Component: motifs[i % motifs.length],
    }));
    setElements(generated);
  }, []);

  return (
    <motion.div style={{ y: yOffset }} className="absolute inset-0 pointer-events-none w-full h-full">
      {elements.map((el) => (
        <motion.div
          key={el.id}
          className="absolute bottom-[-100px]"
          style={{
            left: el.left,
            width: el.size,
            height: el.size,
          }}
          animate={{
            y: ["0vh", "-120vh"],
            rotate: [0, Math.random() > 0.5 ? 45 : -45, 0],
          }}
          transition={{
            duration: el.duration,
            repeat: Infinity,
            delay: el.delay,
            ease: "linear",
          }}
        >
          <el.Component />
        </motion.div>
      ))}
    </motion.div>
  );
}
