'use client';

import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { FaBriefcase } from 'react-icons/fa';

const EXPERIENCES = [
  {
    id: 1,
    role: 'Full Stack Developer',
    company: 'Tech Solutions Inc.',
    duration: 'Jan 2023 - Present',
    description: 'Spearheaded the development of a scalable MERN stack application, improving performance by 40%. Collaborated with cross-functional teams to deliver high-quality software solutions.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Tailwind']
  },
  {
    id: 2,
    role: 'Frontend Developer',
    company: 'Creative Web Agency',
    duration: 'Jun 2021 - Dec 2022',
    description: 'Designed and implemented responsive and interactive user interfaces using React and Next.js. Integrated RESTful APIs and optimized web applications for maximum speed.',
    technologies: ['Next.js', 'TypeScript', 'Redux', 'Framer Motion']
  },
  {
    id: 3,
    role: 'Web Development Intern',
    company: 'StartUp Hub',
    duration: 'Jan 2021 - May 2021',
    description: 'Assisted in building functional components for the company dashboard. Learned and applied best practices in Git version control and agile methodologies.',
    technologies: ['HTML/CSS', 'JavaScript', 'React', 'Git']
  }
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 bg-foreground/[0.02]">
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeading 
          title="Work Experience" 
          subtitle="My professional journey and the roles I've played in building successful digital products." 
        />

        <div className="max-w-4xl mx-auto mt-16 relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-accent transform md:-translate-x-1/2 rounded-full hidden sm:block"></div>

          <div className="space-y-12">
            {EXPERIENCES.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row items-start ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                
                {/* Timeline Dot */}
                <div className="hidden sm:flex absolute left-4 md:left-1/2 transform -translate-x-1/2 w-10 h-10 bg-background border-4 border-primary-500 rounded-full items-center justify-center z-10">
                  <FaBriefcase className="text-primary-500 text-sm" />
                </div>

                {/* Content */}
                <div className={`w-full sm:pl-16 md:pl-0 md:w-1/2 ${
                  index % 2 === 0 ? 'md:pl-12' : 'md:pr-12 text-left md:text-right'
                }`}>
                  <div className="glass p-6 md:p-8 rounded-2xl border border-foreground/5 hover:border-primary-500/30 transition-colors shadow-lg hover:shadow-primary-500/10">
                    <span className="inline-block px-3 py-1 bg-primary-500/10 text-primary-500 rounded-full text-sm font-medium mb-3">
                      {exp.duration}
                    </span>
                    <h3 className="text-2xl font-bold font-heading mb-1">{exp.role}</h3>
                    <h4 className="text-lg text-foreground/80 mb-4 font-medium">{exp.company}</h4>
                    <p className="text-foreground/70 mb-6 text-left">
                      {exp.description}
                    </p>
                    <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? 'justify-start' : 'justify-start md:justify-end'}`}>
                      {exp.technologies.map(tech => (
                        <span key={tech} className="text-xs font-semibold px-2 py-1 bg-background rounded-md text-foreground/80 border border-foreground/10">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
