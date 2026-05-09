import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

interface HeroSectionProps {
  onCTAClick: () => void;
  onProgramsClick: () => void;
}

export default function HeroSection({ onCTAClick, onProgramsClick }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-30">
        <img
          src="/images/Hero img.jpg"
          alt="Abhinav Parkour Academy Training"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 h-screen flex items-center">
        <div className="max-w-4xl">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <img src="/images/icon.png" alt="Abhinav Parkour Academy Logo" className="h-20 w-20 rounded-full mb-4" />
          </motion.div>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <div className="inline-flex items-center px-4 py-2 bg-red-600/20 border border-red-500/30 rounded-full">
              <div className="w-2 h-2 bg-red-500 rounded-full mr-3 animate-pulse" />
              <span className="text-red-400 font-medium text-sm">Hyderabad's Premier Training Facility</span>
            </div>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight"
          >
            Hyderabad's Elite
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
              Movement & Performance
            </span>
            Academy
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed"
          >
            Training the next generation of athletes through structured, high-performance programs in 
            Gymnastics, Parkour, Calisthenics, Kickboxing & Functional Fitness.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <button
              onClick={onCTAClick}
              className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold text-lg rounded-lg hover:from-red-700 hover:to-red-800 transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-red-500/25"
            >
              Book a Trial Session
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button
              onClick={onProgramsClick}
              className="group inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-gray-600 text-white font-bold text-lg rounded-lg hover:bg-gray-800 hover:border-gray-500 transform hover:scale-105 transition-all duration-300"
            >
              View Programs
              <Play className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform" />
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-8"
          >
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-red-500">500+</div>
              <div className="text-gray-400 text-sm">Athletes Trained</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-red-500">8+</div>
              <div className="text-gray-400 text-sm">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-red-500">15+</div>
              <div className="text-gray-400 text-sm">Competition Wins</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-red-500">5</div>
              <div className="text-gray-400 text-sm">Training Programs</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-red-500 rounded-full mt-2 animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
}
