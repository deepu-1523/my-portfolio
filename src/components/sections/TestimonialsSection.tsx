'use client';

import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { FaQuoteLeft } from 'react-icons/fa';

const TESTIMONIALS = [
  {
    name: 'John Doe',
    role: 'Project Manager at TechCorp',
    content: 'Working with Deepu was an absolute pleasure. He delivered our project on time and exceeded our expectations in terms of code quality and design.',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John'
  },
  {
    name: 'Sarah Smith',
    role: 'Founder of StartupX',
    content: 'Highly skilled developer who truly understands modern web architectures. His attention to detail and proactive communication made the process seamless.',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
  },
  {
    name: 'Mike Johnson',
    role: 'Senior Developer',
    content: 'Deepu writes incredibly clean and maintainable code. His knowledge of the MERN stack is top-notch, and he is a great team player.',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike'
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-foreground/[0.02]">
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeading 
          title="Testimonials" 
          subtitle="What people say about my work and professionalism." 
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-8 rounded-2xl relative"
            >
              <FaQuoteLeft className="text-primary-500/20 text-6xl absolute top-4 right-4" />
              
              <div className="relative z-10">
                <p className="text-foreground/80 italic mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-500/20 overflow-hidden border-2 border-primary-500">
                    <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold font-heading">{testimonial.name}</h4>
                    <p className="text-sm text-foreground/60">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
