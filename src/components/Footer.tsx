import Link from 'next/link';
import { FaGithub, FaLinkedin, FaTwitter, FaHeart } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-slate-200/80 bg-white/90 text-slate-800 shadow-[0_-8px_30px_rgba(15,23,42,0.08)] backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/95 dark:text-slate-100">
      <div className="container mx-auto px-4 py-12 md:px-8">
        <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-center">
            <Link href="#home" className="mb-4 text-3xl font-bold font-heading text-gradient">
              DC.
            </Link>
            <p className="max-w-sm text-center text-slate-600 dark:text-slate-300 md:text-left">
              Building scalable, modern, and beautiful web applications. Turning ideas into reality with the MERN stack.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center md:items-center">
            <h3 className="mb-4 text-xl font-heading font-semibold text-slate-900 dark:text-white">Quick Links</h3>
            <ul className="space-y-2 text-center md:text-left">
              <li><Link href="#home" className="text-slate-600 transition-colors hover:text-primary-500 dark:text-slate-300 dark:hover:text-primary-400">Home</Link></li>
              <li><Link href="#about" className="text-slate-600 transition-colors hover:text-primary-500 dark:text-slate-300 dark:hover:text-primary-400">About</Link></li>
              <li><Link href="#projects" className="text-slate-600 transition-colors hover:text-primary-500 dark:text-slate-300 dark:hover:text-primary-400">Projects</Link></li>
              <li><Link href="#contact" className="text-slate-600 transition-colors hover:text-primary-500 dark:text-slate-300 dark:hover:text-primary-400">Contact</Link></li>
            </ul>
          </div>

          {/* Social */}
          <div className="flex flex-col items-center md:items-center">
            <h3 className="mb-4 text-xl font-heading font-semibold text-slate-900 dark:text-white">Connect</h3>
            <div className="flex space-x-4">
              <a href="https://github.com/deepu-1523" target="_blank" rel="noopener noreferrer" className="rounded-full bg-slate-100 p-3 text-slate-700 transition-all hover:bg-primary-500 hover:text-white dark:bg-slate-800 dark:text-slate-200">
                <FaGithub size={20} />
              </a>
              <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="rounded-full bg-slate-100 p-3 text-slate-700 transition-all hover:bg-primary-500 hover:text-white dark:bg-slate-800 dark:text-slate-200">
                <FaLinkedin size={20} />
              </a>
              <a href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer" className="rounded-full bg-slate-100 p-3 text-slate-700 transition-all hover:bg-primary-500 hover:text-white dark:bg-slate-800 dark:text-slate-200">
                <FaTwitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between border-t border-slate-200/80 pt-8 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400 md:flex-row">
          <p>&copy; {currentYear} Deepu Chaurasiya. All rights reserved.</p>
          <p className="mt-2 flex items-center md:mt-0">
            Made with <FaHeart className="mx-1 text-red-500" /> using Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
