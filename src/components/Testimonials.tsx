import { Card, CardContent } from "./ui/card";
import { Star, Quote } from "lucide-react";
import { motion } from "motion/react";

const testimonials = [
  {
    name: "David Thompson",
    company: "Tech Innovations Inc.",
    role: "CEO",
    content: "TechNova Solutions transformed our business with their exceptional software development services. Their team's expertise and dedication exceeded our expectations.",
    rating: 5,
    avatar: "DT",
  },
  {
    name: "Lisa Martinez",
    company: "Global Retail Co.",
    role: "CTO",
    content: "Working with TechNova was a game-changer for us. They delivered a robust e-commerce platform that significantly increased our online sales.",
    rating: 5,
    avatar: "LM",
  },
  {
    name: "Robert Johnson",
    company: "Healthcare Plus",
    role: "Director of IT",
    content: "The healthcare management system they built for us is outstanding. It's user-friendly, secure, and has improved our operational efficiency dramatically.",
    rating: 5,
    avatar: "RJ",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated background */}
      <motion.div
        className="absolute inset-0 opacity-20"
        animate={{
          background: [
            "radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.3) 0%, transparent 50%)",
            "radial-gradient(circle at 80% 50%, rgba(168, 85, 247, 0.3) 0%, transparent 50%)",
            "radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.3) 0%, transparent 50%)",
          ],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div 
            className="inline-block px-4 py-2 bg-blue-500/20 backdrop-blur-sm border border-blue-400/30 text-blue-300 rounded-full mb-4"
            whileHover={{ scale: 1.05 }}
          >
            Testimonials
          </motion.div>
          <h2 className="text-white mb-4">
            What Our Clients Say
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients have to say 
            about working with us.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <Card className="bg-white/5 backdrop-blur-md border-white/10 hover:bg-white/10 transition-all h-full">
                <CardContent className="pt-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.3, type: "spring" }}
                    className="mb-4"
                  >
                    <Quote className="text-blue-400 mb-2" size={32} />
                  </motion.div>

                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + 0.1 * i }}
                        whileHover={{ scale: 1.2, rotate: 180 }}
                      >
                        <Star className="text-yellow-400 fill-yellow-400" size={20} />
                      </motion.div>
                    ))}
                  </div>

                  <p className="text-gray-300 mb-6">"{testimonial.content}"</p>

                  <div className="flex items-center gap-4">
                    <motion.div
                      className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white flex-shrink-0"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      {testimonial.avatar}
                    </motion.div>
                    <div>
                      <div className="text-white">{testimonial.name}</div>
                      <div className="text-gray-400">{testimonial.role}</div>
                      <div className="text-gray-500 text-sm">{testimonial.company}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
