import { motion } from "motion/react";
import { Lightbulb, PenTool, Code2, Rocket, CheckCircle2 } from "lucide-react";

const steps = [
  {
    icon: Lightbulb,
    title: "Discovery & Planning",
    description: "We analyze your needs and create a strategic roadmap for success.",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: PenTool,
    title: "Design & Prototype",
    description: "Our designers craft intuitive, beautiful user experiences.",
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: Code2,
    title: "Development",
    description: "Expert developers bring your vision to life with clean code.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: CheckCircle2,
    title: "Testing & QA",
    description: "Rigorous testing ensures flawless performance and security.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Rocket,
    title: "Launch & Support",
    description: "We deploy your solution and provide ongoing maintenance.",
    color: "from-purple-500 to-indigo-500",
  },
];

export function Process() {
  return (
    <section className="py-20 px-4 bg-white relative overflow-hidden">
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div 
            className="inline-block px-4 py-2 bg-green-100 text-green-600 rounded-full mb-4"
            whileHover={{ scale: 1.05 }}
          >
            Our Process
          </motion.div>
          <h2 className="text-gray-900 mb-4">
            How We Work
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our proven methodology ensures successful project delivery from concept to launch.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-yellow-500 via-blue-500 to-purple-500 -translate-y-1/2" />

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 relative">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <motion.div
                  whileHover={{ scale: 1.05, y: -10 }}
                  className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100 relative z-10"
                >
                  <motion.div
                    className={`w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center relative overflow-hidden`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <step.icon className="text-white relative z-10" size={32} />
                    <motion.div
                      className="absolute inset-0 bg-white"
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 2 }}
                      transition={{ duration: 0.4 }}
                      style={{ opacity: 0.2 }}
                    />
                  </motion.div>

                  <div className="text-center">
                    <motion.div
                      className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white z-20 shadow-lg"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + 0.3, type: "spring" }}
                    >
                      {index + 1}
                    </motion.div>

                    <h3 className="text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </motion.div>

                {/* Arrow for mobile/tablet */}
                {index < steps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="lg:hidden flex justify-center my-4"
                  >
                    <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-purple-500" />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
