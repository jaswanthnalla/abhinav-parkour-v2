import { motion } from "framer-motion";
import { Play, Users, Award, Shield } from "lucide-react";

export default function FacilitiesSection() {
  const facilities = [
    {
      title: "Elite Training Arena",
      description: "Professional-grade equipment and safety-certified training environment",
      image: "/images/Hero img.jpg",
      icon: <Award className="h-6 w-6" />,
      features: ["Olympic-grade equipment", "Safety-certified setup", "Professional flooring"]
    },
    {
      title: "Summer Camp Facilities",
      description: "Dedicated spaces for intensive training camps and special programs",
      image: "/images/Summer Camp.jpg",
      icon: <Users className="h-6 w-6" />,
      features: ["Campus-style setup", "Group training areas", "Recreation spaces"]
    },
    {
      title: "Safety First Environment",
      description: "Every aspect designed with athlete safety and optimal training in mind",
      image: "/images/1.jpg",
      icon: <Shield className="h-6 w-6" />,
      features: ["Crash mats and padding", "Emergency protocols", "First-aid certified staff"]
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-black">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            World-Class Facilities
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Train in Hyderabad's most advanced athletic facility, designed for serious athletes 
            who demand the best equipment and training environment.
          </p>
        </motion.div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {facilities.map((facility, index) => (
            <motion.div
              key={facility.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-xl bg-gray-800 border border-gray-700 hover:border-gray-600 transition-all duration-300"
            >
              {/* Facility Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={facility.image}
                  alt={facility.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Icon Overlay */}
                <div className="absolute top-4 left-4 p-3 bg-red-600/90 rounded-lg backdrop-blur-sm">
                  <div className="text-white">
                    {facility.icon}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3">
                  {facility.title}
                </h3>
                
                <p className="text-gray-300 mb-4 leading-relaxed">
                  {facility.description}
                </p>

                {/* Features */}
                <div className="space-y-2">
                  {facility.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Video Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 border border-gray-700"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-white mb-4">
                See Our Training in Action
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Watch our athletes train in our state-of-the-art facility. Every piece of equipment 
                is chosen for maximum effectiveness and safety.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-800/50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-red-500 mb-1">5000+</div>
                  <div className="text-gray-400 text-sm">Sq Ft Training Area</div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-red-500 mb-1">50+</div>
                  <div className="text-gray-400 text-sm">Professional Equipment</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-video bg-gray-800 rounded-xl overflow-hidden border border-gray-600">
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="group relative">
                    <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center group-hover:bg-red-700 transition-colors">
                      <Play className="h-8 w-8 text-white ml-1" />
                    </div>
                    <div className="absolute inset-0 bg-red-600 rounded-full animate-ping opacity-20" />
                  </button>
                </div>
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-sm font-medium">Training Facility Tour</p>
                  <p className="text-xs text-gray-300">Click to watch</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Equipment Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { name: "Olympic Bars", icon: "🏋️" },
            { name: "Safety Mats", icon: "🛡️" },
            { name: "Training Rings", icon: "🤸" },
            { name: "Parkour Setup", icon: "🏃" }
          ].map((item) => (
            <div
              key={item.name}
              className="bg-gray-800/50 rounded-lg p-4 text-center border border-gray-700 hover:border-red-500 transition-colors"
            >
              <div className="text-3xl mb-2">{item.icon}</div>
              <div className="text-white font-medium text-sm">{item.name}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
