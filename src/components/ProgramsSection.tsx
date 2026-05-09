import { motion } from "framer-motion";
import { Users, Zap, Target, Award, Activity } from "lucide-react";

interface Program {
  title: string;
  description: string;
  benefits: string[];
  icon: React.ReactNode;
  image: string;
  color: string;
}

export default function ProgramsSection() {
  const programs: Program[] = [
    {
      title: "Gymnastics",
      description: "Master body control, flexibility, and artistic movement through structured progression training.",
      benefits: ["Enhanced Flexibility", "Body Awareness", "Core Strength", "Artistic Expression"],
      icon: <Activity className="h-8 w-8" />,
      image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Professional%20gymnastics%20training%20in%20modern%20facility%2C%20athlete%20performing%20on%20parallel%20bars%2C%20dark%20athletic%20environment%2C%20high%20quality%20equipment&image_size=landscape_16_9",
      color: "from-purple-600 to-purple-700"
    },
    {
      title: "Parkour",
      description: "Learn efficient movement through obstacles with speed, precision, and creative flow.",
      benefits: ["Spatial Awareness", "Quick Reflexes", "Creative Problem-Solving", "Fear Management"],
      icon: <Zap className="h-8 w-8" />,
      image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Parkour%20athlete%20jumping%20between%20urban%20obstacles%2C%20dynamic%20movement%2C%20professional%20training%20environment%2C%20dark%20modern%20aesthetic&image_size=landscape_16_9",
      color: "from-orange-600 to-orange-700"
    },
    {
      title: "Calisthenics",
      description: "Build incredible strength using only your body weight through progressive skill development.",
      benefits: ["Raw Strength", "Muscle Control", "Functional Fitness", "Skill Mastery"],
      icon: <Target className="h-8 w-8" />,
      image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Calisthenics%20athlete%20performing%20human%20flag%2C%20outdoor%20training%20setup%2C%20muscular%20physique%2C%20professional%20training%20environment&image_size=landscape_16_9",
      color: "from-blue-600 to-blue-700"
    },
    {
      title: "Kickboxing",
      description: "Develop striking techniques, cardiovascular endurance, and mental discipline through combat training.",
      benefits: ["Cardio Fitness", "Self-Defense", "Mental Focus", "Coordination"],
      icon: <Award className="h-8 w-8" />,
      image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Kickboxing%20training%20session%2C%20athlete%20throwing%20powerful%20kick%2C%20professional%20training%20gym%2C%20dark%20modern%20environment&image_size=landscape_16_9",
      color: "from-red-600 to-red-700"
    },
    {
      title: "Functional Fitness",
      description: "Enhance real-world movement patterns, injury prevention, and overall athletic performance.",
      benefits: ["Injury Prevention", "Movement Quality", "Athletic Performance", "Longevity"],
      icon: <Users className="h-8 w-8" />,
      image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Functional%20fitness%20training%2C%20athlete%20doing%20compound%20movements%2C%20modern%20training%20facility%2C%20professional%20equipment&image_size=landscape_16_9",
      color: "from-green-600 to-green-700"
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
            Elite Training Programs
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Choose your path to athletic excellence with our comprehensive training programs 
            designed for serious athletes and beginners alike.
          </p>
        </motion.div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {programs.map((program, index) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-xl bg-gray-800 border border-gray-700 hover:border-gray-600 transition-all duration-300 hover:scale-105"
            >
              {/* Program Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${program.color} opacity-60`} />
                
                {/* Icon Overlay */}
                <div className="absolute top-4 right-4 p-3 bg-black/50 rounded-lg backdrop-blur-sm">
                  <div className="text-white">
                    {program.icon}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3">
                  {program.title}
                </h3>
                
                <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                  {program.description}
                </p>

                {/* Benefits */}
                <div className="space-y-2 mb-6">
                  {program.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                      <span className="text-gray-300 text-sm">{benefit}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button className={`w-full py-3 px-4 bg-gradient-to-r ${program.color} text-white font-semibold rounded-lg hover:opacity-90 transition-opacity duration-200`}>
                  Learn More
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-lg text-gray-300 mb-6">
            Ready to start your athletic journey? Choose your program and begin training today.
          </p>
          <button className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold text-lg rounded-lg hover:from-red-700 hover:to-red-800 transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-red-500/25">
            Book Your Trial Session
          </button>
        </motion.div>
      </div>
    </section>
  );
}