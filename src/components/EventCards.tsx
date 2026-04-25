"use client";

import { motion } from "framer-motion";
import { weddingData } from "../config/wedding-data";
import dynamic from "next/dynamic";

const Stack = dynamic(() => import("./Stack"), { ssr: false });

/* Sub-component for a single event card to be placed in the Stack */
interface WeddingEvent {
  nameEnglish: string;
  nameHindi?: string;
  date: string;
  time: string;
  venue: string;
  imageUrl?: string;
}

function EventStackCard({ event }: { event: WeddingEvent }) {
  const getGradientTint = (name: string) => {
    switch (name.toLowerCase()) {
      case "marwa": return "from-orange-500/80 via-orange-800/80";
      case "haldi": return "from-yellow-400/80 via-yellow-700/80";
      case "sangeet": return "from-purple-500/80 via-purple-800/80";
      case "mehndi": return "from-green-500/80 via-emerald-800/80";
      default: return "from-rose-600/80 via-rose-900/80";
    }
  };

  const tintClass = getGradientTint(event.nameEnglish);

  return (
    <div className="relative w-full h-full rounded-[24px] overflow-hidden bg-white shadow-2xl">
      {/* Background image covering full card */}
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={event.imageUrl ? { backgroundImage: `url(${event.imageUrl})` } : { backgroundColor: '#2D3748' }}
      />
      
      {/* Gradient color overlay specific to event */}
      <div className={`absolute inset-0 bg-gradient-to-b ${tintClass} to-black/90 mix-blend-multiply`} />
      
      {/* Dark overlay at bottom for text readability */}
      <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black via-black/80 to-transparent" />
      
      {/* Content wrapper anchored to bottom */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 z-10 text-[#FDFBF7]">
        <h3 className="font-display italic text-5xl md:text-6xl mb-6 font-semibold drop-shadow-lg">
          {event.nameEnglish}
        </h3>
        
        <div className="flex flex-col gap-5 font-cormorant text-lg md:text-xl opacity-100 tracking-wide bg-black/40 p-6 rounded-2xl backdrop-blur-md border border-white/20 shadow-xl">
          
          <div className="flex flex-col">
            <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#E5989B] font-bold mb-1">
              When
            </span>
            <p className="font-semibold">{event.date}</p>
            <p className="opacity-80 italic">{event.time}</p>
          </div>

          <div className="w-8 h-[1px] bg-[#E5989B]/50" />

          <div className="flex flex-col">
            <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#E5989B] font-bold mb-1">
              Where
            </span>
            <p className="font-semibold">{event.venue}</p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default function EventCards() {
  return (
    <section className="w-full bg-[#FDFBF7] text-[#4A0A0C] py-24 overflow-hidden relative">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 flex flex-col items-center px-4"
      >
        <h2 className="font-yatra text-[#E5989B] text-3xl md:text-4xl mb-4 drop-shadow-sm">
          शुभ अवसर
        </h2>
        <p className="font-english text-[#7A1D2D] text-6xl md:text-7xl mb-12 drop-shadow-sm">
          Celebrations
        </p>

        {/* The Stack Component */}
        <div className="w-80 h-[28rem] md:w-96 md:h-[32rem]">
          <Stack
            randomRotation={true}
            sensitivity={50}
            sendToBackOnClick={true}
            autoplay={false}
            animationConfig={{ stiffness: 260, damping: 20 }}
            cards={weddingData.events.map((event, i) => (
              <EventStackCard key={i} event={event} />
            ))}
          />
        </div>
      </motion.div>
    </section>
  );
}
