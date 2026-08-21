'use client';

import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaBootstrap, FaGitAlt, FaGithub
} from 'react-icons/fa';
import {
  SiTypescript, SiNextdotjs, SiTailwindcss, SiExpress, SiJsonwebtokens, SiSocketdotio, SiMongodb, SiMongoose, SiMysql, SiFirebase, SiPostman, SiVercel, SiNetlify
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

const SKILL_CATEGORIES = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML5', icon: <FaHtml5 className="text-[#E34F26]" /> },
      { name: 'CSS3', icon: <FaCss3Alt className="text-[#1572B6]" /> },
      { name: 'JavaScript', icon: <FaJs className="text-[#F7DF1E]" /> },
      { name: 'TypeScript', icon: <SiTypescript className="text-[#3178C6]" /> },
      { name: 'React.js', icon: <FaReact className="text-[#61DAFB]" /> },
      { name: 'Next.js', icon: <SiNextdotjs className="text-foreground" /> },
      { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-[#06B6D4]" /> },
      { name: 'Bootstrap', icon: <FaBootstrap className="text-[#7952B3]" /> },
    ]
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', icon: <FaNodeJs className="text-[#339933]" /> },
      { name: 'Express.js', icon: <SiExpress className="text-foreground" /> },
      { name: 'REST API', icon: <div className="text-primary-500 font-bold">API</div> },
      { name: 'JWT Auth', icon: <SiJsonwebtokens className="text-[#000000] dark:text-white" /> },
      { name: 'Multer', icon: <div className="text-accent font-bold">M</div> },

    ]
  },
  {
    title: 'Database',
    skills: [
      { name: 'MongoDB', icon: <SiMongodb className="text-[#47A248]" /> },
      { name: 'Mongoose', icon: <SiMongoose className="text-[#880000]" /> },
      { name: 'MySQL', icon: <SiMysql className="text-[#4479A1]" /> },

    ]
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', icon: <FaGitAlt className="text-[#F05032]" /> },
      { name: 'GitHub', icon: <FaGithub className="text-foreground" /> },
      { name: 'VS Code', icon: <VscVscode className="text-[#007ACC]" /> },
      { name: 'Postman', icon: <SiPostman className="text-[#FF6C37]" /> },
      { name: 'Vercel', icon: <SiVercel className="text-foreground" /> },
      { name: 'Netlify', icon: <SiNetlify className="text-[#00C7B7]" /> },
    ]
  }
];

export default function SkillsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.8 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring' as const, stiffness: 100 } }
  };

  return (
    <section id="skills" className="py-20 bg-foreground/[0.02]">
      <div className="container mx-auto px-4 md:px-8">
        <SectionHeading
          title="My Skills"
          subtitle="A comprehensive list of technologies and tools I work with to build robust applications."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {SKILL_CATEGORIES.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-8 rounded-2xl"
            >
              <h3 className="text-2xl font-heading font-semibold mb-6 text-gradient inline-block">
                {category.title}
              </h3>

              <motion.div
                className="grid grid-cols-2 sm:grid-cols-3 gap-4"
                variants={containerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-50px" }}
              >
                {category.skills.map((skill) => (
                  <motion.div
                    variants={itemVariants}
                    key={skill.name}
                    whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0], transition: { duration: 0.3 } }}
                    className="flex flex-col items-center justify-center p-4 rounded-xl hover:bg-foreground/5 border border-transparent hover:border-foreground/10 cursor-pointer shadow-sm hover:shadow-md"
                  >
                    <div className="text-4xl mb-3">{skill.icon}</div>
                    <span className="text-sm font-medium text-foreground/80 text-center">{skill.name}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
