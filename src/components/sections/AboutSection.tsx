'use client';

import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import { FaGraduationCap, FaBriefcase, FaCode, FaRocket } from 'react-icons/fa';

const highlights = [
  {
    title: 'Education',
    text: 'MCA (Master of Computer Application)',
    icon: FaGraduationCap,
    accent: 'text-primary-500 bg-primary-500/10'
  },
  {
    title: 'Experience',
    text: '1+ years building modern web applications',
    icon: FaBriefcase,
    accent: 'text-accent bg-accent/10'
  }
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-20">
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeading
          title="About Me"
          subtitle="I combine thoughtful design, clean architecture, and modern development practices to build products that feel effortless."
        />

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-[2rem] glass p-8 shadow-xl transition-all border border-foreground/10 hover:border-primary-500/30"
          >
            <div className="mb-4 inline-flex items-center rounded-full border border-primary-500/20 bg-primary-500/10 px-3 py-1 text-sm font-medium text-primary-600 dark:text-primary-400">
              <FaRocket className="mr-2" /> Passionate builder
            </div>
            <h3 className="mb-4 font-heading text-2xl font-bold text-foreground">
              Turning ideas into polished digital experiences
            </h3>
            <p className="mb-6 leading-relaxed text-foreground/80">
              I&apos;m a dedicated MERN stack developer who enjoys building scalable applications with smooth user flows, responsive interfaces, and performant architecture.
            </p>
            <p className="mb-6 leading-relaxed text-foreground/80">
              My focus is on creating products that feel premium from the first click through the last interaction, while staying practical and maintainable.
            </p>
            <p className="border-l-4 border-primary-500 pl-4 italic font-medium text-foreground/90">
              “Building the future of the web, one thoughtful experience at a time.”
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid gap-6"
          >
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="group rounded-[1.5rem] glass p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl border border-foreground/10 hover:border-primary-500/30">
                  <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${item.accent}`}>
                    <Icon size={24} />
                  </div>
                  <h4 className="mb-2 text-lg font-bold text-foreground">{item.title}</h4>
                  <p className="text-sm text-foreground/75 leading-relaxed">{item.text}</p>
                </div>
              );
            })}

            <div className="rounded-[1.5rem] glass bg-gradient-to-br from-primary-500/10 via-sky-500/5 to-accent/10 p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl border border-foreground/10 hover:border-primary-500/30">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500 dark:text-emerald-400">
                <FaCode size={24} />
              </div>
              <h4 className="mb-2 text-lg font-bold text-foreground">My Approach</h4>
              <p className="text-sm text-foreground/75 leading-relaxed">
                Clean code, responsive design, and thoughtful UX are the foundation of everything I build.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
