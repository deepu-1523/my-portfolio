'use client';

import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { FaLaptopCode, FaServer, FaDatabase, FaMobileAlt, FaLayerGroup, FaRocket } from 'react-icons/fa';

const SERVICES = [
  {
    title: 'Frontend Development',
    description: 'Building responsive, accessible, and highly interactive user interfaces using React and Next.js.',
    icon: <FaLaptopCode />,
    color: 'text-blue-500',
    bg: 'bg-blue-500/10'
  },
  {
    title: 'Backend Development',
    description: 'Developing robust and secure RESTful APIs using Node.js, Express, and modern backend architecture.',
    icon: <FaServer />,
    color: 'text-green-500',
    bg: 'bg-green-500/10'
  },
  {
    title: 'Full Stack Solutions',
    description: 'End-to-end web application development connecting frontend interfaces with powerful backend systems.',
    icon: <FaLayerGroup />,
    color: 'text-purple-500',
    bg: 'bg-purple-500/10'
  },
  {
    title: 'Database Design',
    description: 'Designing efficient database schemas and managing data with MongoDB and Mongoose.',
    icon: <FaDatabase />,
    color: 'text-yellow-500',
    bg: 'bg-yellow-500/10'
  },
  {
    title: 'Responsive Design',
    description: 'Ensuring your application looks and functions flawlessly across all devices and screen sizes.',
    icon: <FaMobileAlt />,
    color: 'text-pink-500',
    bg: 'bg-pink-500/10'
  },
  {
    title: 'Deployment & CI/CD',
    description: 'Deploying applications to cloud platforms like Vercel and setting up continuous integration.',
    icon: <FaRocket />,
    color: 'text-orange-500',
    bg: 'bg-orange-500/10'
  }
];

export default function ServicesSection() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <SectionHeading 
          title="My Services" 
          subtitle="What I can do for you. Comprehensive web development services tailored to your needs." 
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-8 rounded-2xl group hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300 relative overflow-hidden"
            >
              {/* Hover effect gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="relative z-10">
                <div className={`w-16 h-16 ${service.bg} ${service.color} rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-sm`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold font-heading mb-3 group-hover:text-primary-500 transition-colors">
                  {service.title}
                </h3>
                <p className="text-foreground/70 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
