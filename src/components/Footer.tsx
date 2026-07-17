import Link from 'next/link';
import { FaGithub, FaLinkedin, FaTwitter, FaHeart } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background/80 glass border-t border-foreground/10 py-12 mt-20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <Link href="#home" className="text-3xl font-bold font-heading text-gradient mb-4">
              DC.
            </Link>
            <p className="text-foreground/70 text-center md:text-left max-w-sm">
              Building scalable, modern, and beautiful web applications. Turning ideas into reality with the MERN stack.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-xl font-heading font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-center md:text-left">
              <li><Link href="#home" className="text-foreground/70 hover:text-primary-500 transition-colors">Home</Link></li>
              <li><Link href="#about" className="text-foreground/70 hover:text-primary-500 transition-colors">About</Link></li>
              <li><Link href="#projects" className="text-foreground/70 hover:text-primary-500 transition-colors">Projects</Link></li>
              <li><Link href="#contact" className="text-foreground/70 hover:text-primary-500 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Social */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-xl font-heading font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4">
              <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="p-3 bg-foreground/5 rounded-full hover:bg-primary-500 hover:text-white transition-all">
                <FaGithub size={20} />
              </a>
              <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="p-3 bg-foreground/5 rounded-full hover:bg-primary-500 hover:text-white transition-all">
                <FaLinkedin size={20} />
              </a>
              <a href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer" className="p-3 bg-foreground/5 rounded-full hover:bg-primary-500 hover:text-white transition-all">
                <FaTwitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-foreground/60">
          <p>&copy; {currentYear} Deepu Chaurasiya. All rights reserved.</p>
          <p className="flex items-center mt-2 md:mt-0">
            Made with <FaHeart className="text-red-500 mx-1" /> using Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
