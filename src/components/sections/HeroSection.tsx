'use client';

import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from 'react-icons/fa';
import { useEffect, useState } from 'react';

const TYPING_SPEED = 100;
const DELETING_SPEED = 50;
const PAUSE_DURATION = 2000;
const TITLES = [
  'Full Stack MERN Developer',
  'Next.js Enthusiast',
  'UI/UX Developer',
  'Problem Solver'
];

export default function HeroSection() {
  const [text, setText] = useState('');
  const [titleIndex, setTitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentTitle = TITLES[titleIndex];

    if (isDeleting) {
      if (text === '') {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % TITLES.length);
      } else {
        timer = setTimeout(() => {
          setText(text.substring(0, text.length - 1));
        }, DELETING_SPEED);
      }
    } else {
      if (text === currentTitle) {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, PAUSE_DURATION);
      } else {
        timer = setTimeout(() => {
          setText(currentTitle.substring(0, text.length + 1));
        }, TYPING_SPEED);
      }
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, titleIndex]);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-12 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="container mx-auto px-4 z-10">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center md:text-left"
          >
            <h2 className="text-xl md:text-2xl font-semibold text-primary-500 mb-2">Hello, World!</h2>
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-4">
              Hi, I'm <br />
              <span className="text-gradient">Deepu Chaurasiya</span>
            </h1>
            
            <div className="h-8 md:h-10 mb-6">
              <span className="text-2xl md:text-3xl font-medium text-foreground/80 border-r-2 border-primary-500 pr-2 animate-pulse">
                {text}
              </span>
            </div>

            <p className="text-lg text-foreground/70 mb-8 max-w-xl mx-auto md:mx-0">
              I build scalable, highly performant, and beautiful web applications. 
              Turning complex problems into elegant, modern digital experiences.
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-8">
              <a 
                href="#contact" 
                className="px-8 py-3 bg-gradient-to-r from-primary-600 to-accent text-white rounded-full font-medium hover:shadow-lg hover:shadow-primary-500/30 transition-all transform hover:-translate-y-1"
              >
                Contact Me
              </a>
              <a 
                href="/resume.pdf" 
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 glass text-foreground rounded-full font-medium hover:bg-foreground/5 flex items-center gap-2 transition-all transform hover:-translate-y-1"
              >
                <FaDownload /> Download Resume
              </a>
            </div>

            <div className="flex justify-center md:justify-start gap-6">
              <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-primary-500 transition-colors transform hover:scale-110">
                <FaGithub size={28} />
              </a>
              <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-primary-500 transition-colors transform hover:scale-110">
                <FaLinkedin size={28} />
              </a>
              <a href="mailto:your.email@example.com" className="text-foreground/60 hover:text-primary-500 transition-colors transform hover:scale-110">
                <FaEnvelope size={28} />
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 flex justify-center"
          >
            <div className="relative w-64 h-64 md:w-96 md:h-96">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-500 to-accent rounded-full animate-spin-slow opacity-50 blur-lg"></div>
              {/* Fallback image if placeholder is not available, using a stylized div */}
              <div className="absolute inset-2 bg-background rounded-full overflow-hidden border-4 border-background shadow-2xl flex items-center justify-center">
                <img 
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Deepu" 
                  alt="Deepu Chaurasiya" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
