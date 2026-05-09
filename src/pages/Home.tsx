import MinimalHeader from "@/components/MinimalHeader";
import CelebrityCarousel from "@/components/CelebrityCarousel";
import TrainersMinimal from "@/components/TrainersMinimal";
import FranchiseSection from "@/components/FranchiseSection";
import MapSection from "@/components/MapSection";
import Footer from "@/components/Footer";
import CursorFollower from "@/components/CursorFollower";
import UnicornSceneSection from "@/components/UnicornSceneSection";
import VideoSection from "@/components/VideoSection";
import StatsStrip from "@/components/StatsStrip";
import MediaLogosStrip from "@/components/MediaLogosStrip";
import ChatBot from "@/components/ChatBot";

/*
  Page flow matches beerbiceps.com structure:
  1. Hero Slider (auto-play, fade transitions)
  2. Media Logos Strip ("Featured In" marquee)
  3. Stats Strip (counter numbers)
  4. Video Section (scroll-triggered text)
  5. Programs Grid (2-col venture cards)
  6. Celebrity Carousel (marquee)
  7. Benefits
  8. Trainers
  9. Franchise CTA
  10. Map/Contact
  11. Footer
*/

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-black">
      <CursorFollower />
      <MinimalHeader />
      <UnicornSceneSection />
      <MediaLogosStrip />
      <StatsStrip />
      <VideoSection />
      <CelebrityCarousel />
      <FranchiseSection />
      <MapSection />
      <TrainersMinimal />
      <Footer />
      <ChatBot />
    </div>
  );
}
