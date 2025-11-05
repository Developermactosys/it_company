import { CheckCircle, Award, Target, Users2 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "motion/react";

const features = [
  "Experienced team of certified professionals",
  "Proven track record of successful projects",
  "Agile development methodology",
  "24/7 customer support and maintenance",
  "Competitive pricing and flexible contracts",
  "Latest technology stack and best practices",
];

const values = [
  { icon: Award, title: "Excellence", description: "Committed to delivering the highest quality" },
  { icon: Target, title: "Innovation", description: "Pushing boundaries with cutting-edge solutions" },
  { icon: Users2, title: "Collaboration", description: "Working together to achieve your goals" },
];

export function About() {
  return (
    <section id="about" className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div className="container mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div 
              className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full mb-4"
              whileHover={{ scale: 1.05 }}
            >
              About Us
            </motion.div>
            <h2 className="text-gray-900 mb-6">
              Leading the Way in{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                IT Innovation
              </span>
            </h2>
            <p className="text-gray-600 mb-6">
              With over 15 years of experience in the IT industry, TechNova Solutions 
              has established itself as a trusted partner for businesses seeking digital 
              transformation and technological excellence.
            </p>
            <p className="text-gray-600 mb-8">
              Our team of expert developers, designers, and consultants work tirelessly 
              to deliver solutions that not only meet but exceed our clients' expectations.
            </p>
            <div className="space-y-3">
              {features.map((feature, index) => (
                <motion.div 
                  key={index} 
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 10 }}
                >
                  <CheckCircle className="text-green-500 flex-shrink-0 mt-1" size={20} />
                  <span className="text-gray-700">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div 
              className="rounded-2xl overflow-hidden shadow-2xl relative"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 z-10" />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1584291527908-033f4d6542c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwdmlzdWFsaXphdGlvbiUyMHNjcmVlbnxlbnwxfHx8fDE3NjE5MTMwMDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Data visualization"
                className="w-full h-auto relative z-0"
              />
            </motion.div>
            
            <motion.div
              className="absolute -top-6 -right-6 bg-gradient-to-br from-blue-600 to-purple-600 text-white p-6 rounded-xl shadow-2xl z-20"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, type: "spring" }}
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                >
                  15+
                </motion.div>
                <div>Years of Excellence</div>
              </div>
            </motion.div>

            {/* Floating decorative elements */}
            <motion.div
              className="absolute -bottom-6 -left-6 w-24 h-24 bg-purple-500/20 rounded-full blur-2xl"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </motion.div>
        </div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100"
            >
              <motion.div
                className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mb-4"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <value.icon className="text-white" size={28} />
              </motion.div>
              <h3 className="text-gray-900 mb-2">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
