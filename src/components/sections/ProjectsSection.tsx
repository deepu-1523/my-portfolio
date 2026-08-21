'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const PROJECTS = [
  {
    id: 1,
    title: 'MERN Authentication System',
    description: 'A complete authentication system with JWT, email verification, password reset, and role-based access control.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    category: 'Full Stack',
    githubUrl: '#',
    liveUrl: '#',
  },
  {
    id: 2,
    title: 'Student Management System',
    description: 'A comprehensive dashboard for managing student records, attendance, grades, and course enrollments.',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80',
    tags: ['Next.js', 'Tailwind', 'MongoDB'],
    category: 'Full Stack',
    githubUrl: '#',
    liveUrl: '#',
  },
  {
    id: 3,
    title: 'Premium Portfolio Website',
    description: 'A responsive and animated personal portfolio built with modern web technologies and glassmorphism design.',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
    tags: ['Next.js', 'Framer Motion', 'Tailwind'],
    category: 'Frontend',
    githubUrl: '#',
    liveUrl: '#',
  },
  {
    id: 4,
    title: 'Task Tracker API',
    description: 'A RESTful API for task management with features like pagination, filtering, sorting, and user associations.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    tags: ['Node.js', 'Express', 'JWT'],
    category: 'Backend',
    githubUrl: '#',
    liveUrl: '#',
  }
];

const CATEGORIES = ['All', 'Full Stack', 'Frontend', 'Backend'];

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = PROJECTS.filter(project => 
    activeCategory === 'All' ? true : project.category === activeCategory
  );

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeading 
          title="Featured Projects" 
          subtitle="Some of my recent work. Real-world applications built with modern technologies." 
        />

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 mt-8">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                activeCategory === category
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                  : 'glass text-foreground/80 hover:text-primary-500'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -10, scale: 1.02, rotateX: 2, rotateY: -2, transition: { duration: 0.3 } }}
                className="glass rounded-2xl overflow-hidden group border border-foreground/5 hover:border-primary-500/30 transition-colors shadow-lg hover:shadow-2xl hover:shadow-primary-500/10"
              >
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden">
                  <div className="absolute inset-0 bg-primary-900/20 group-hover:bg-transparent transition-colors z-10"></div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Overlay Links */}
                  <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6 z-20">
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="p-4 bg-primary-500 text-white rounded-full hover:bg-primary-600 transform hover:scale-110 transition-all shadow-lg" aria-label="GitHub">
                      <FaGithub size={24} />
                    </a>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="p-4 bg-accent text-white rounded-full hover:bg-accent/80 transform hover:scale-110 transition-all shadow-lg" aria-label="Live Demo">
                      <FaExternalLinkAlt size={24} />
                    </a>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold font-heading mb-3 group-hover:text-primary-500 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-foreground/70 mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-xs font-medium px-3 py-1 bg-foreground/5 text-primary-500 rounded-full border border-primary-500/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
