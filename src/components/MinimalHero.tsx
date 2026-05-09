import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function MinimalHero() {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY || 0);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const bgScale = Math.min(1.1, 1 + scrollY * 0.0002);
  const textOpacity = Math.max(0.85, 1 - scrollY * 0.0003);
  const fgTranslate = -scrollY * 0.6;

  return (
    <section className="relative w-full h-screen overflow-hidden bg-[#111111]">
      {/* Background eyes layer from Hero bg */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          backgroundImage: "url('/images/hero-bg.webp')",
          backgroundRepeat: "no-repeat",
          backgroundSize: `${250 * bgScale}% auto`,
          backgroundPosition: "center 25%",
          filter: "blur(4px) brightness(40%)",
        }}
      />
      <div className="absolute inset-0 bg-black/70" />

      {/* Left Typography block (absolute) */}
      <div
        className="absolute z-[4] max-w-[50%]"
        style={{ left: "8%", top: "20vh", opacity: textOpacity }}
      >
        <div className="text-[#F5F5F5]/70 text-sm mb-4">Abhinav Parkour Academy / Hyderabad</div>
        <h1 className="text-[#F5F5F5] font-bold leading-[0.95] text-[64px] sm:text-[80px] md:text-[96px]">
          Abhinav<br />Parkour<br />Academy
        </h1>
        <p className="mt-4 text-[#F5F5F5]/80 text-lg">Elevating Movement. Building Athletes.</p>
      </div>

      {/* Foreground founder image (absolute center, no mask) */}
      <motion.img
        src="/images/hero-image.png"
        alt="Founder"
        className="absolute z-[3] left-1/2 -translate-x-1/2 drop-shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
        style={{ bottom: 0, height: "90%", width: "auto", objectFit: "contain", transform: `translate(-50%, ${fgTranslate}px)` }}
        initial={{ opacity: 0, translateY: 30 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />
    </section>
  );
}
