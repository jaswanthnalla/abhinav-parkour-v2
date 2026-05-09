import { motion } from "framer-motion";
import { useState } from "react";

export default function CredibilityStrip() {
  const [isPaused, setIsPaused] = useState(false);

  const achievements = [
    "Celebrity Endorsed Training",
    "15+ Competition Wins",
    "8+ Years of Excellence",
    "500+ Athletes Trained",
    "Professional Coaches",
    "Safety Certified Facility",
    "Hyderabad's Premier Academy",
    "International Training Standards"
  ];

  return (
    <section className="py-8 bg-gradient-to-r from-gray-900 to-gray-800 border-y border-gray-700">
      <div className="container mx-auto px-4">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-white mb-2">Trusted By The Best</h3>
          <p className="text-gray-400">Hyderabad's choice for professional athletic training</p>
        </div>
        
        <div 
          className="relative overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <motion.div
            className="flex gap-8 whitespace-nowrap"
            animate={{
              x: isPaused ? 0 : ["-100%", "0%"],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 30,
                ease: "linear",
              },
            }}
          >
            {/* Duplicate the items for seamless loop */}
            {[...achievements, ...achievements].map((achievement, index) => (
              <div
                key={index}
                className="flex-shrink-0 px-6 py-3 bg-gray-800/50 border border-gray-700 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full" />
                  <span className="text-white font-medium">{achievement}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Celebrity/Brand Logos Section */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-gray-800 rounded-lg flex items-center justify-center mx-auto mb-2">
              <span className="text-2xl font-bold text-red-500">★</span>
            </div>
            <p className="text-gray-300 text-sm">Celebrity Athletes</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-gray-800 rounded-lg flex items-center justify-center mx-auto mb-2">
              <span className="text-2xl font-bold text-red-500">🏆</span>
            </div>
            <p className="text-gray-300 text-sm">Championship Winners</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-gray-800 rounded-lg flex items-center justify-center mx-auto mb-2">
              <span className="text-2xl font-bold text-red-500">⚡</span>
            </div>
            <p className="text-gray-300 text-sm">Elite Performers</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-gray-800 rounded-lg flex items-center justify-center mx-auto mb-2">
              <span className="text-2xl font-bold text-red-500">💪</span>
            </div>
            <p className="text-gray-300 text-sm">Professional Athletes</p>
          </div>
        </div>
      </div>
    </section>
  );
}
