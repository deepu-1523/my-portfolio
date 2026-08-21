import Link from 'next/link';
import { FaGithub, FaLinkedin, FaTwitter, FaHeart } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-foreground/10 glass text-foreground shadow-[0_-8px_30px_rgba(15,23,42,0.04)] backdrop-blur-md">
      <div className="container mx-auto px-4 py-12 md:px-8">
        <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <Link href="#home" className="mb-4 text-3xl font-bold font-heading text-gradient">
              DC..
            </Link>
            <p className="max-w-sm text-center text-foreground/70 md:text-left">
              Building scalable, modern, and beautiful web applications. Turning ideas into reality with the MERN stack.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="mb-4 text-xl font-heading font-semibold text-foreground">Quick Links</h3>
            <ul className="space-y-2 text-center md:text-left">
              <li><Link href="#home" className="text-foreground/70 transition-colors hover:text-primary-500">Home</Link></li>
              <li><Link href="#about" className="text-foreground/70 transition-colors hover:text-primary-500">About</Link></li>
              <li><Link href="#projects" className="text-foreground/70 transition-colors hover:text-primary-500">Projects</Link></li>
              <li><Link href="#contact" className="text-foreground/70 transition-colors hover:text-primary-500">Contact</Link></li>
            </ul>
          </div>

          {/* Social */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="mb-4 text-xl font-heading font-semibold text-foreground">Connect</h3>
            <div className="flex space-x-4">
              <a href="https://github.com/deepu-1523" target="_blank" rel="noopener noreferrer" className="rounded-full glass p-3 text-foreground/80 transition-all hover:bg-primary-500 hover:text-white">
                <FaGithub size={20} />
              </a>
              <a href="http://linkdin.com/Deepu chaurasiya-527444244/" target="_blank" rel="noopener noreferrer" className="rounded-full glass p-3 text-foreground/80 transition-all hover:bg-primary-500 hover:text-white">
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between border-t border-foreground/10 pt-8 text-sm text-foreground/60 md:flex-row">
          <p>&copy; {currentYear} Deepu Chaurasiya. All rights reserved.</p>
          <p className="mt-2 flex items-center md:mt-0">
            Made with <FaHeart className="mx-1 text-red-500" /> using Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
