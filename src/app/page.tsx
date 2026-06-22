import FormalInvite from "@/components/FormalInvite";
import SaveTheDate from "@/components/SaveTheDate";
import OurStory from "@/components/OurStory";
import Countdown from "@/components/Countdown";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between w-full relative bg-deepMaroon">
      <FormalInvite />
      <SaveTheDate />
      <OurStory />
      <Countdown />
    </main>
  );
}
