import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    bgImage: "/images/hero-image.png",
    title: "Elevating Movement",
    subtitle: "One Athlete at a Time",
  },
  {
    bgImage: "/images/hero-bg.png",
    title: "Train With",
    subtitle: "Hyderabad's Elite",
  },
  {
    bgImage: "/images/trainer.jpeg",
    title: "World-Class",
    subtitle: "Coaching & Programs",
  },
];

export default function UnicornSceneSection() {
  const [current, setCurrent] = useState(0);
  const [, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((p) => (p + 1) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const goTo = (i: number) => {
    setDirection(i > current ? 1 : -1);
    setCurrent(i);
  };

  const slide = slides[current];

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">
      {/* Background Image with Fade — radial mask blends edges into black */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`bg-${current}`}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
        >
          <img
            src={slide.bgImage}
            alt=""
            className="w-full h-full object-cover"
            style={{
              maskImage: 'radial-gradient(ellipse 90% 95% at 50% 50%, black 0%, rgba(0,0,0,0.95) 35%, rgba(0,0,0,0.5) 65%, transparent 100%)',
              WebkitMaskImage: 'radial-gradient(ellipse 90% 95% at 50% 50%, black 0%, rgba(0,0,0,0.95) 35%, rgba(0,0,0,0.5) 65%, transparent 100%)',
            }}
            onError={(e) => { (e.currentTarget as HTMLImageElement).src = "/images/hero-bg.png"; }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 100% 100% at 50% 50%, transparent 30%, rgba(0,0,0,0.4) 70%, black 100%)' }} />
        </motion.div>
      </AnimatePresence>

      {/* Text Content — stacked on mobile, split left/right on desktop */}
      <div className="relative z-10 h-full flex items-center">
        <div className="w-full px-4 sm:px-6 md:px-10 lg:px-16">
          {/* Mobile: stacked layout */}
          <div className="flex md:hidden flex-col items-center text-center gap-2">
            <AnimatePresence mode="wait">
              <motion.h1
                key={`title-m-${current}`}
                className="heading-display text-white"
                style={{ fontSize: 'clamp(1.6rem, 8vw, 2.5rem)', lineHeight: '0.95' }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
              >
                {slide.title}
              </motion.h1>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.h1
                key={`subtitle-m-${current}`}
                className="heading-display gradient-text"
                style={{ fontSize: 'clamp(1.6rem, 8vw, 2.5rem)', lineHeight: '0.95' }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
              >
                {slide.subtitle}
              </motion.h1>
            </AnimatePresence>
          </div>

          {/* Desktop: split left/right */}
          <div className="hidden md:flex items-center justify-between gap-2">
            <div className="w-[35%] text-left">
              <AnimatePresence mode="wait">
                <motion.h1
                  key={`title-${current}`}
                  className="heading-display text-white"
                  style={{ fontSize: 'clamp(2rem, 4.5vw, 4rem)', lineHeight: '0.95' }}
                  initial={{ opacity: 0, x: -60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
                >
                  {slide.title}
                </motion.h1>
              </AnimatePresence>
            </div>

            <div className="w-[24%] flex-shrink-0" />

            <div className="w-[35%] text-right">
              <AnimatePresence mode="wait">
                <motion.h1
                  key={`subtitle-${current}`}
                  className="heading-display gradient-text"
                  style={{ fontSize: 'clamp(2rem, 4.5vw, 4rem)', lineHeight: '0.95' }}
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 30 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                >
                  {slide.subtitle}
                </motion.h1>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-1 rounded-full transition-all duration-500 ${
              i === current
                ? "w-10 bg-brand-peach"
                : "w-4 bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
