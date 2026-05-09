import { motion } from "framer-motion";
import { Shield, TrendingUp, Users, Award } from "lucide-react";

export default function TrainingPhilosophy() {
  const principles = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Safety First",
      description: "Every movement is taught with proper progressions and safety protocols to ensure injury-free training.",
      color: "from-green-600 to-green-700"
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Structured Progression",
      description: "Systematic skill development from beginner to advanced levels with measurable milestones and achievements.",
      color: "from-blue-600 to-blue-700"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Individual Attention",
      description: "Personalized coaching approach recognizing each athlete's unique strengths, goals, and learning pace.",
      color: "from-purple-600 to-purple-700"
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Performance Metrics",
      description: "Data-driven training with regular assessments, goal tracking, and performance optimization.",
      color: "from-orange-600 to-orange-700"
    }
  ];

  const process = [
    { step: "Assessment", description: "Initial evaluation of current fitness level and goals" },
    { step: "Planning", description: "Customized training program based on individual needs" },
    { step: "Training", description: "Progressive skill development with expert coaching" },
    { step: "Tracking", description: "Regular progress monitoring and program adjustments" },
    { step: "Achievement", description: "Goal completion and advanced skill certification" }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-black to-gray-900">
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
            Our Training Philosophy
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We believe in building athletes through systematic, science-based training that develops 
            both physical capabilities and mental discipline.
          </p>
        </motion.div>

        {/* Core Principles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {principles.map((principle, index) => (
            <motion.div
              key={principle.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 h-full hover:border-gray-600 transition-all duration-300 hover:scale-105">
                {/* Icon */}
                <div className={`inline-flex p-3 bg-gradient-to-r ${principle.color} rounded-lg mb-4 text-white`}>
                  {principle.icon}
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3">
                  {principle.title}
                </h3>
                
                <p className="text-gray-300 text-sm leading-relaxed">
                  {principle.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Training Process */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 border border-gray-700"
        >
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            Our 5-Step Training Process
          </h3>
          
          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-red-600 to-orange-600 hidden lg:block" />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
              {process.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="relative text-center"
                >
                  {/* Step Number */}
                  <div className="relative z-10 w-12 h-12 bg-gradient-to-r from-red-600 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">
                    {index + 1}
                  </div>
                  
                  {/* Step Content */}
                  <h4 className="text-lg font-bold text-white mb-2">
                    {step.step}
                  </h4>
                  <p className="text-gray-300 text-sm">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-red-500 mb-2">95%</div>
            <div className="text-gray-300 text-sm">Injury-Free Training</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-500 mb-2">85%</div>
            <div className="text-gray-300 text-sm">Goal Achievement Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-500 mb-2">4.9/5</div>
            <div className="text-gray-300 text-sm">Student Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-500 mb-2">24/7</div>
            <div className="text-gray-300 text-sm">Support Available</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}