import { motion } from "motion/react";

const technologies = [
  { name: "React", category: "Frontend" },
  { name: "Angular", category: "Frontend" },
  { name: "Vue.js", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "Python", category: "Backend" },
  { name: "Java", category: "Backend" },
  { name: "AWS", category: "Cloud" },
  { name: "Azure", category: "Cloud" },
  { name: "Google Cloud", category: "Cloud" },
  { name: "Docker", category: "DevOps" },
  { name: "Kubernetes", category: "DevOps" },
  { name: "TensorFlow", category: "AI/ML" },
  { name: "MongoDB", category: "Database" },
  { name: "PostgreSQL", category: "Database" },
];

const categories = ["Frontend", "Backend", "Cloud", "DevOps", "AI/ML", "Database"];

export function TechStack() {
  return (
    <section className="py-20 px-4 bg-gray-50 relative overflow-hidden">
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div 
            className="inline-block px-4 py-2 bg-purple-100 text-purple-600 rounded-full mb-4"
            whileHover={{ scale: 1.05 }}
          >
            Technology Stack
          </motion.div>
          <h2 className="text-gray-900 mb-4">
            Powered by Cutting-Edge Technologies
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We leverage the latest and most powerful technologies to build robust, 
            scalable solutions for your business.
          </p>
        </motion.div>

        {/* Category filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category, index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 bg-white border border-gray-200 rounded-full cursor-pointer hover:border-purple-500 hover:text-purple-600 transition-all shadow-sm"
            >
              {category}
            </motion.div>
          ))}
        </motion.div>

        {/* Tech grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all cursor-pointer border border-gray-100 group"
            >
              <div className="text-center">
                <motion.div
                  className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center text-white"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  {tech.name.charAt(0)}
                </motion.div>
                <div className="text-gray-900 group-hover:text-purple-600 transition-colors">
                  {tech.name}
                </div>
                <div className="text-gray-500 text-xs mt-1">{tech.category}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating tech logos animation */}
        <div className="mt-16 relative h-32 overflow-hidden">
          <motion.div
            className="flex gap-8 absolute"
            animate={{ x: [0, -1000] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            {[...technologies, ...technologies].map((tech, index) => (
              <div
                key={index}
                className="flex-shrink-0 px-6 py-3 bg-white rounded-lg shadow-md border border-gray-200"
              >
                <span className="text-gray-700">{tech.name}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
