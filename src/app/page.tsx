import Hero from "@/components/Hero";
import FormalInvite from "@/components/FormalInvite";
import EventCards from "@/components/EventCards";
import CoupleBio from "@/components/CoupleBio";
import OurStory from "@/components/OurStory";
import SeeTheRoute from "@/components/SeeTheRoute";
import Countdown from "@/components/Countdown";
import PhotoDome from "@/components/PhotoDome";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between w-full relative bg-deepMaroon">
      <Hero />
      <FormalInvite />
      <EventCards />
      <CoupleBio />
      <OurStory />
      <SeeTheRoute />
      <PhotoDome />
      <Countdown />
      
      {/* Footer / Copyright */}
      <footer className="w-full bg-[#2b181a] py-12 flex flex-col items-center border-t border-[#E5989B]/10 relative z-10">
        <div className="text-[#FDFBF7]/60 text-sm font-body font-bold tracking-widest bg-black/20 px-6 py-2 rounded-full border border-[#E5989B]/20 shadow-sm mt-4 flex items-center gap-2 backdrop-blur-sm">
          <span>Developed by</span>
          <a href="https://github.com/ex2uply" target="_blank" rel="noopener noreferrer" className="text-[#E5989B] hover:text-[#FDFBF7] transition-colors underline decoration-1 underline-offset-4">
            @ex2uply
          </a>
        </div>
      </footer>
    </main>
  );
}
