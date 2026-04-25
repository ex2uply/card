"use client";

import { motion } from "framer-motion";
import { EventDetails } from "../types";
import BotanicalSvg from "./BotanicalSvg";

interface EventCardProps {
  event: EventDetails;
  index: number;
}

export default function EventCard({ event, index }: EventCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="relative flex-shrink-0 w-[90vw] md:w-[60vw] lg:w-[45vw] h-[85vh] md:h-[70vh] bg-teal rounded-2xl p-8 md:p-12 snap-center overflow-hidden flex flex-col justify-between"
    >
      <div className="absolute top-0 right-[-10%] w-[60%] h-full opacity-20 pointer-events-none text-gold">
        <BotanicalSvg className="w-full h-full object-cover" />
      </div>

      <div className="relative z-10 flex flex-col gap-2">
        <h3 className="font-hindi text-4xl md:text-5xl text-gold mb-2">
          {event.nameHindi}
        </h3>
        <h4 className="font-display tracking-[0.2em] uppercase text-2xl md:text-3xl text-cream mb-6">
          {event.nameEnglish}
        </h4>

        <div className="flex flex-col gap-4 text-cream/90 font-body text-sm md:text-base mb-8">
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 mt-0.5 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p>{event.date}</p>
          </div>
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 mt-0.5 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p>{event.time}</p>
          </div>
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 mt-0.5 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <p className="max-w-[80%]">{event.venue}</p>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-auto">
        <a
          href={event.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 border border-gold text-gold rounded-full font-hindi text-lg hover:bg-gold hover:text-teal transition-colors"
        >
          <span>नक्शा देखें</span>
          <span className="font-body">→</span>
        </a>
      </div>
    </motion.div>
  );
}
