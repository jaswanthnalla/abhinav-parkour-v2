import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, MotionValue } from "framer-motion";
import { Shield, Brain, Move, Dumbbell, Lightbulb, Target } from "lucide-react";

const points = [
  { text: "Builds Resilience & Confidence", desc: "Push past mental barriers and discover strength you never knew you had", icon: Shield, accent: "#FFB7A5" },
  { text: "Enhances Focus & Discipline", desc: "Train your mind as intensely as your body — precision demands presence", icon: Brain, accent: "#6EE7B7" },
  { text: "Develops Coordination", desc: "Master the connection between thought and movement, body and space", icon: Move, accent: "#7DD3FC" },
  { text: "Builds Real Strength", desc: "Functional power that translates to every aspect of life", icon: Dumbbell, accent: "#FCD34D" },
  { text: "Sparks Creativity", desc: "Movement is expression — find your unique style and flow", icon: Lightbulb, accent: "#C4B5FD" },
  { text: "Prepares for Life", desc: "Skills that go far beyond the gym — adaptability, grit, and resilience", icon: Target, accent: "#F9A8D4" },
];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * Math.max(0, Math.min(1, t));
}

function getSlideValues(progress: number, index: number) {
  const count = points.length;
  const seg = 1 / count;
  const start = index * seg;
  const mid = start + seg * 0.5;
  const end = start + seg;

  let opacity = 0;
  if (progress < start) opacity = 0;
  else if (progress < start + seg * 0.15) opacity = lerp(0, 1, (progress - start) / (seg * 0.15));
  else if (progress < end - seg * 0.15) opacity = 1;
  else if (progress < end) opacity = lerp(1, 0, (progress - (end - seg * 0.15)) / (seg * 0.15));
  else opacity = 0;

  let y = 0;
  if (progress < start) y = 60;
  else if (progress < start + seg * 0.2) y = lerp(60, 0, (progress - start) / (seg * 0.2));
  else if (progress < end - seg * 0.15) y = 0;
  else if (progress < end) y = lerp(0, -60, (progress - (end - seg * 0.15)) / (seg * 0.15));
  else y = -60;

  let scale = 1;
  if (progress < start) scale = 0.85;
  else if (progress < start + seg * 0.2) scale = lerp(0.85, 1, (progress - start) / (seg * 0.2));
  else if (progress < end - seg * 0.2) scale = 1;
  else if (progress < end) scale = lerp(1, 0.85, (progress - (end - seg * 0.2)) / (seg * 0.2));
  else scale = 0.85;

  return { opacity, y, scale };
}

export default function BenefitsChildren() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const [progress, setProgress] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setProgress(v);
  });

  // Heading values
  const headingOpacity = progress < 0.06 ? 1 : progress < 0.13 ? lerp(1, 0, (progress - 0.06) / 0.07) : 0;
  const headingScale = progress < 0.13 ? lerp(1, 0.9, progress / 0.13) : 0.9;

  // Content progress (after heading fades)
  const contentP = Math.max(0, Math.min(1, (progress - 0.15) / 0.8));

  // Active index for dots
  const activeIdx = Math.min(Math.floor(contentP * points.length), points.length - 1);

  // Progress bar opacity
  const barOpacity = progress < 0.1 ? 0 : progress < 0.17 ? lerp(0, 1, (progress - 0.1) / 0.07) : 1;

  return (
    <section ref={containerRef} className="relative bg-brand-dark2" style={{ height: `${(points.length + 1) * 100}vh` }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark2 via-brand-dark to-brand-dark2" />
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, rgba(255,183,165,0.3) 0%, transparent 60%)`,
        }} />

        {/* Heading */}
        <div
          className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none transition-none"
          style={{ opacity: headingOpacity, transform: `scale(${headingScale})` }}
        >
          <div className="text-center px-6">
            <div className="section-accent-line" />
            <h2 className="heading-section text-display-md text-white mb-4">
              Why Movement Matters
            </h2>
            <p className="font-body text-brand-text/50 text-lg max-w-2xl mx-auto">
              Building stronger bodies and sharper minds through structured movement training
            </p>
            <div className="mt-8 flex items-center justify-center gap-2 text-brand-text/30 text-sm font-heading uppercase tracking-widest">
              <span>Scroll to explore</span>
              <span className="animate-bounce">↓</span>
            </div>
          </div>
        </div>

        {/* Benefit slides */}
        {points.map((point, i) => {
          const vals = getSlideValues(contentP, i);
          const Icon = point.icon;
          return (
            <div
              key={point.text}
              className="absolute inset-0 flex items-center justify-center px-6"
              style={{
                opacity: vals.opacity,
                transform: `scale(${vals.scale}) translateY(${vals.y}px)`,
                pointerEvents: vals.opacity > 0.5 ? "auto" : "none",
              }}
            >
              <div className="flex flex-col items-center text-center max-w-3xl relative">
                {/* Step number */}
                <div
                  className="font-heading font-black text-[8rem] md:text-[12rem] leading-none select-none absolute -top-16 md:-top-24"
                  style={{ opacity: vals.opacity > 0.5 ? 0.04 : 0, color: point.accent }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>

                {/* Icon */}
                <div className="relative mb-8">
                  <div
                    className="w-20 h-20 md:w-24 md:h-24 rounded-2xl flex items-center justify-center relative z-10"
                    style={{ backgroundColor: `${point.accent}15`, border: `1px solid ${point.accent}30` }}
                  >
                    <Icon className="h-10 w-10 md:h-12 md:w-12" style={{ color: point.accent }} />
                  </div>
                  <div
                    className="absolute inset-0 rounded-2xl blur-2xl opacity-30"
                    style={{ backgroundColor: point.accent }}
                  />
                </div>

                <h3 className="font-heading font-black text-2xl sm:text-3xl md:text-5xl uppercase tracking-tight text-white mb-4 leading-tight">
                  {point.text}
                </h3>
                <p className="font-body text-brand-text/50 text-base md:text-xl max-w-xl leading-relaxed">
                  {point.desc}
                </p>
              </div>
            </div>
          );
        })}

        {/* Progress bar */}
        <div
          className="absolute bottom-0 left-0 right-0 z-20"
          style={{ opacity: barOpacity }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            {points.map((point, i) => (
              <div
                key={i}
                className="rounded-full transition-all duration-300"
                style={{
                  width: 8,
                  height: 8,
                  backgroundColor: point.accent,
                  transform: `scale(${activeIdx === i ? 1 : 0.6})`,
                  opacity: activeIdx === i ? 1 : 0.3,
                }}
              />
            ))}
          </div>
          <div className="h-[2px] bg-white/5">
            <div
              className="h-full bg-brand-peach/40 transition-none"
              style={{ width: `${contentP * 100}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
