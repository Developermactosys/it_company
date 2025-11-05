import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { motion } from "motion/react";
import { 
  Cloud, 
  Code, 
  Database, 
  Smartphone, 
  Shield, 
  Zap,
  ArrowRight
} from "lucide-react";

const services = [
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure and migration services to optimize your business operations.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Code,
    title: "Custom Software Development",
    description: "Tailored software solutions built to meet your unique business requirements and goals.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Database,
    title: "Data Analytics & AI",
    description: "Transform your data into actionable insights with our advanced analytics and AI solutions.",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications that engage your users.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Comprehensive security solutions to protect your business from cyber threats.",
    color: "from-red-500 to-pink-500",
  },
  {
    icon: Zap,
    title: "IT Consulting",
    description: "Strategic technology consulting to guide your digital transformation journey.",
    color: "from-yellow-500 to-orange-500",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 px-4 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div 
            className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full mb-4"
            whileHover={{ scale: 1.05 }}
          >
            Our Services
          </motion.div>
          <h2 className="text-gray-900 mb-4">
            Comprehensive IT Solutions
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We offer a full spectrum of IT services designed to help your business 
            thrive in the digital landscape.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <Card className="h-full hover:shadow-2xl transition-all duration-300 border-gray-200 group cursor-pointer relative overflow-hidden">
                {/* Animated gradient background */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity`}
                />
                
                <CardHeader>
                  <motion.div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 relative overflow-hidden`}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <service.icon className="text-white relative z-10" size={28} />
                    <motion.div
                      className="absolute inset-0 bg-white"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.6 }}
                      style={{ opacity: 0.2 }}
                    />
                  </motion.div>
                  
                  <CardTitle className="group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                
                <CardContent>
                  <motion.div
                    className="flex items-center text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"
                    initial={{ x: -10 }}
                    whileHover={{ x: 0 }}
                  >
                    <span className="mr-2">Learn more</span>
                    <ArrowRight size={16} />
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
