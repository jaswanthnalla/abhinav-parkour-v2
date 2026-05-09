import { useRef, useEffect, SyntheticEvent } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

export default function VideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-20%" });

  // Scroll Progress Logic
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Scale for the overlay text (grows slightly as you scroll down, but stays visible)
  const overlayScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.15]);

  // Black overlay opacity — starts semi-transparent, fades to almost fully transparent as you scroll
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.7, 0.4, 0.1]);

  // Opacity for the bottom text (fades in after the overlay is gone)
  const bottomTextOpacity = useTransform(scrollYProgress, [0.4, 0.5], [0, 1]);

  useEffect(() => {
    if (videoRef.current && isInView) {
      videoRef.current.playbackRate = 0.75;
      videoRef.current.play().catch(error => {
        console.error("Autoplay prevented:", error);
      });
    }
  }, [isInView]);

  const handleVideoError = (e: SyntheticEvent<HTMLVideoElement, Event>) => {
    console.error("Video failed to load", e);
  };

  return (
    // Height is 250vh to allow for scroll distance
    <section ref={containerRef} className="relative w-full h-[250vh] bg-black">
      {/* Sticky Container to keep video fixed while scrolling */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center isolate">
        
        {/* Background Video */}
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover z-0"
          src="/videos/parkour-girls.mp4"
          autoPlay
          loop
          muted
          playsInline
          onError={handleVideoError}
        />

        {/* Overlay with Mix Blend Mode: Black Background, White Text = Video inside Text */}
        {/* Controlled by scroll opacity */}
        <motion.div
          className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black mix-blend-multiply"
          style={{ scale: overlayScale, opacity: overlayOpacity }}
        >
           <h2 className="text-[2.7rem] sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase leading-none text-white text-center px-2">
            DEFY LIMITS<br />
            MASTER MOVEMENT
          </h2>
        </motion.div>

        {/* Bottom Text - Appears after scroll */}
        <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center pointer-events-none">
          <motion.h3 
            className="text-white text-xl font-bold tracking-widest uppercase drop-shadow-lg"
            style={{ opacity: bottomTextOpacity }}
          >
            Train Like a Pro
          </motion.h3>
        </div>

      </div>
    </section>
  );
}
