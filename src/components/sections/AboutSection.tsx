'use client';

import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { FaGraduationCap, FaBriefcase, FaCode } from 'react-icons/fa';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeading 
          title="About Me" 
          subtitle="Get to know me better, my background, and my professional journey." 
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-12">
          
          {/* Bio Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-heading font-semibold mb-4">
              Passionate Full Stack Developer
            </h3>
            <p className="text-foreground/70 mb-6 leading-relaxed">
              I am a dedicated MERN Stack Developer with a strong passion for building scalable and efficient web applications. I love turning complex problems into simple, beautiful, and intuitive designs. 
            </p>
            <p className="text-foreground/70 mb-6 leading-relaxed">
              My goal is to always build products that provide pixel-perfect, performant experiences. I enjoy exploring new technologies and continuously improving my skills to stay at the forefront of web development.
            </p>
            <p className="text-foreground/70 leading-relaxed border-l-4 border-primary-500 pl-4 italic">
              "Building the future of the web, one line of code at a time."
            </p>
          </motion.div>

          {/* Cards / Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <div className="glass p-6 rounded-2xl hover:bg-foreground/5 transition-colors group">
              <div className="w-12 h-12 bg-primary-500/10 text-primary-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FaGraduationCap size={24} />
              </div>
              <h4 className="text-lg font-semibold mb-2">Education</h4>
              <p className="text-foreground/60 text-sm">B.Tech in Computer Science & Engineering</p>
            </div>

            <div className="glass p-6 rounded-2xl hover:bg-foreground/5 transition-colors group">
              <div className="w-12 h-12 bg-accent/10 text-accent rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FaBriefcase size={24} />
              </div>
              <h4 className="text-lg font-semibold mb-2">Experience</h4>
              <p className="text-foreground/60 text-sm">2+ Years in Full Stack Web Development</p>
            </div>

            <div className="glass p-6 rounded-2xl hover:bg-foreground/5 transition-colors group sm:col-span-2">
              <div className="w-12 h-12 bg-green-500/10 text-green-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FaCode size={24} />
              </div>
              <h4 className="text-lg font-semibold mb-2">My Approach</h4>
              <p className="text-foreground/60 text-sm">Clean code, responsive design, and seamless user experiences. Always learning and adopting best practices.</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
