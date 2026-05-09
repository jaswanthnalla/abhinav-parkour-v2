import { motion } from "framer-motion";
import { Award, Users, Clock, Star } from "lucide-react";

export default function CoachSection() {
  const coaches = [
    {
      name: "Abhinav Reddy",
      title: "Head Coach & Founder",
      experience: "8+ Years",
      certifications: ["Certified Parkour Coach", "Gymnastics Level 3", "Sports Science Graduate"],
      specialties: ["Parkour", "Gymnastics", "Athletic Development"],
      image: "/images/trainer.jpeg",
      achievements: [
        "Trained 500+ athletes",
        "15+ competition wins",
        "State-level champion",
        "Celebrity trainer"
      ]
    }
  ];

  const stats = [
    { icon: <Users className="h-8 w-8" />, number: "500+", label: "Athletes Trained" },
    { icon: <Award className="h-8 w-8" />, number: "15+", label: "Competition Wins" },
    { icon: <Clock className="h-8 w-8" />, number: "8+", label: "Years Experience" },
    { icon: <Star className="h-8 w-8" />, number: "4.9/5", label: "Student Rating" }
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
            Meet Our Expert Coach
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Learn from Hyderabad's most experienced and accomplished athletic trainer, 
            dedicated to developing champions and transforming lives.
          </p>
        </motion.div>

        {/* Coach Profile */}
        <div className="max-w-4xl mx-auto">
          {coaches.map((coach) => (
            <motion.div
              key={coach.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Coach Image */}
                <div className="flex flex-col items-center">
                  <div className="relative mb-6">
                    <img
                      src={coach.image}
                      alt={coach.name}
                      className="w-48 h-48 rounded-full object-cover border-4 border-red-600 shadow-2xl"
                    />
                    <div className="absolute -bottom-2 -right-2 bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold">
                      {coach.experience}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{coach.name}</h3>
                  <p className="text-red-400 font-medium mb-4">{coach.title}</p>
                </div>

                {/* Coach Details */}
                <div className="lg:col-span-2">
                  {/* Specialties */}
                  <div className="mb-6">
                    <h4 className="text-lg font-bold text-white mb-3">Specialties</h4>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {coach.specialties.map((specialty, idx) => (
                        <span
                          key={idx}
                          className="bg-red-600/20 text-red-300 px-3 py-1 rounded-full text-sm font-medium"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Certifications */}
                  <div className="mb-6">
                    <h4 className="text-lg font-bold text-white mb-3">Certifications</h4>
                    <div className="space-y-2">
                      {coach.certifications.map((cert, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-red-500 rounded-full" />
                          <span className="text-gray-300 text-sm">{cert}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Achievements */}
                  <div>
                    <h4 className="text-lg font-bold text-white mb-3">Key Achievements</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {coach.achievements.map((achievement, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-green-500 rounded-full" />
                          <span className="text-gray-300 text-sm">{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-gray-800/50 rounded-xl p-6 text-center border border-gray-700 hover:border-red-500 transition-colors"
            >
              <div className="inline-flex p-3 bg-red-600/20 rounded-lg mb-4 text-red-400">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Teaching Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl p-8 text-center"
        >
          <h3 className="text-3xl font-bold text-white mb-4">
            My Teaching Philosophy
          </h3>
          <p className="text-red-100 text-lg leading-relaxed max-w-4xl mx-auto">
            "Every athlete has unlimited potential. My role is to unlock that potential through 
            structured training, personalized attention, and creating an environment where champions are made. 
            Safety, discipline, and consistent progress are the foundations of athletic excellence."
          </p>
          <div className="mt-6 text-red-200 font-medium">
            - Abhinav Reddy, Head Coach & Founder
          </div>
        </motion.div>
      </div>
    </section>
  );
}
