'use client';

import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaDownload, FaRocket, FaCode, FaServer } from 'react-icons/fa';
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
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-1/3 top-0 h-[28rem] w-[28rem] rounded-full bg-primary-500/20 blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 h-[24rem] w-[24rem] rounded-full bg-accent/20 blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.14),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(139,92,246,0.16),transparent_35%)]"></div>
      </div>

      <div className="container z-10 mx-auto px-4 md:px-8">
        <div className="flex flex-col-reverse items-center justify-between gap-12 md:flex-row">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center md:text-left"
          >
            <div className="mb-6 inline-flex items-center rounded-full border border-primary-500/20 bg-primary-500/10 px-4 py-2 text-sm font-medium text-primary-600 dark:text-primary-400">
              <FaRocket className="mr-2" /> Available for freelance & full-time opportunities
            </div>

            <h1 className="mb-4 text-5xl font-bold leading-[0.95] tracking-tight md:text-7xl">
              Hi, I&apos;m <br />
              <span className="text-gradient">Deepu Chaurasiya</span>
            </h1>

            <div className="mb-6 h-10 md:h-12">
              <span className="animate-pulse border-r-2 border-primary-500 pr-2 text-2xl font-medium text-foreground/80 md:text-3xl">
                {text}
              </span>
            </div>

            <p className="mx-auto mb-8 max-w-xl text-lg text-foreground/70 md:mx-0">
              I create fast, modern, and elegant web experiences that turn ideas into impactful digital products.
            </p>

            <div className="mb-8 flex flex-wrap justify-center gap-4 md:justify-start">
              <a
                href="#contact"
                className="rounded-full bg-gradient-to-r from-primary-600 to-accent px-8 py-3 font-medium text-white shadow-lg shadow-primary-500/20 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary-500/30"
              >
                Contact Me
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-foreground/10 bg-white/70 px-8 py-3 font-medium text-foreground backdrop-blur-sm transition-all hover:-translate-y-1 hover:bg-foreground/5 dark:bg-slate-950/40"
              >
                <FaDownload /> Download Resume
              </a>
            </div>

            <div className="mb-8 flex flex-wrap justify-center gap-3 md:justify-start">
              <div className="rounded-2xl border border-foreground/10 bg-white/70 px-4 py-3 text-sm shadow-sm backdrop-blur dark:bg-slate-950/40">
                <div className="mb-1 flex items-center gap-2 font-semibold text-foreground">
                  <FaCode className="text-primary-500" /> Frontend Focus
                </div>
                <p className="text-foreground/60">React, Next.js, Tailwind</p>
              </div>
              <div className="rounded-2xl border border-foreground/10 bg-white/70 px-4 py-3 text-sm shadow-sm backdrop-blur dark:bg-slate-950/40">
                <div className="mb-1 flex items-center gap-2 font-semibold text-foreground">
                  <FaServer className="text-accent" /> Backend Strength
                </div>
                <p className="text-foreground/60">Node.js, Express, MongoDB</p>
              </div>
            </div>

            <div className="flex justify-center gap-6 md:justify-start">
              <a href="https://github.com/deepu-1523" target="_blank" rel="noopener noreferrer" className="transform text-foreground/60 transition-all hover:scale-110 hover:text-primary-500">
                <FaGithub size={28} />
              </a>
              <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="transform text-foreground/60 transition-all hover:scale-110 hover:text-primary-500">
                <FaLinkedin size={28} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0, y: [0, -15, 0] }}
            transition={{
              opacity: { duration: 0.8, delay: 0.2 },
              x: { duration: 0.8, delay: 0.2 },
              y: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
            }}
            className="flex flex-1 justify-center"
          >
            <div className="relative h-72 w-72 md:h-96 md:w-96">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary-500 via-sky-400 to-accent opacity-60 blur-xl animate-spin-slow"></div>
              <div className="absolute inset-4 rounded-full border border-white/20"></div>
              <div className="absolute inset-8 rounded-full border border-primary-500/20"></div>
              <div className="absolute inset-2 flex items-center justify-center overflow-hidden rounded-full border-4 border-background bg-background shadow-[0_20px_60px_rgba(59,130,246,0.25)]">
                <img src="Deepu.png" alt="Deepu Chaurasiya" className="h-full w-full object-cover" />
              </div>
              <div className="absolute -left-2 top-10 rounded-full border border-primary-500/20 bg-white/80 px-3 py-2 text-sm font-medium shadow-lg backdrop-blur dark:bg-slate-950/70">
                Next.js
              </div>
              <div className="absolute bottom-6 right-0 rounded-full border border-accent/20 bg-white/80 px-3 py-2 text-sm font-medium shadow-lg backdrop-blur dark:bg-slate-950/70">
                MERN
              </div>
              <div className="absolute bottom-16 left-4 rounded-full border border-foreground/10 bg-white/80 px-3 py-2 text-sm font-medium shadow-lg backdrop-blur dark:bg-slate-950/70">
                UI/UX
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
