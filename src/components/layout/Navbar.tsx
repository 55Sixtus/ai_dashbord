import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Moon, Sun, Lock, Download, FileText } from 'lucide-react';
import logo from '@/assets/images/sixtus_tech_hub_logo_1783582131935.jpg'; // Using the generated logo as a placeholder

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Check initial dark mode
    const storedTheme = localStorage.getItem('theme');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (storedTheme === 'dark' || (!storedTheme && systemDark)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    
    if (newMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/90 dark:bg-navy/95 backdrop-blur-md shadow-md py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 z-50 group shrink-0">
            <img src={logo} alt="Sixtus Tech Hub" className="w-10 h-10 rounded-lg object-cover transition-transform group-hover:scale-110 duration-300" />
            <span className={`font-heading font-extrabold text-xl lg:text-2xl tracking-tight transition-colors duration-300 whitespace-nowrap ${
              isScrolled ? 'text-navy dark:text-white' : 'text-white drop-shadow-md'
            }`}>
              Sixtus Tech Hub
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-4 lg:gap-6">
            <ul className="flex items-center gap-2 lg:gap-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className={`font-semibold px-4 py-2 rounded-full transition-all duration-300 text-sm lg:text-base relative overflow-hidden group ${
                      isScrolled 
                        ? 'text-navy dark:text-gray-200 hover:text-white hover:bg-primary hover:shadow-[0_0_15px_rgba(var(--color-primary),0.5)]' 
                        : 'text-white hover:text-navy hover:bg-white hover:shadow-[0_0_15px_rgba(255,255,255,0.8)]'
                    }`}
                  >
                    <span className="relative z-10">{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
            
            <div className="flex items-center gap-3 lg:gap-4 ml-2 border-l border-white/20 pl-4">
              <a 
                href="https://i.ibb.co/kV7fszGF/Blue-Web-Developer-Resume.png"
                download="Ezirim_Sixtus_CV.png"
                target="_blank"
                rel="noopener noreferrer"
                title="Download CV"
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full font-semibold transition-all duration-300 text-xs lg:text-sm border ${
                  isScrolled 
                    ? 'bg-accent/10 border-accent/30 text-navy dark:text-accent hover:bg-accent hover:text-white' 
                    : 'bg-white/20 border-white/40 text-white hover:bg-white hover:text-navy'
                }`}
              >
                <Download size={15} /> <span>CV</span>
              </a>
              <a 
                href="/login"
                title="Admin Dashboard"
                className={`flex items-center gap-2 px-3.5 py-2 rounded-full font-semibold transition-all duration-300 text-xs lg:text-sm border-2 ${
                  isScrolled 
                    ? 'border-gray-200 dark:border-white/20 text-navy dark:text-gray-200 hover:border-primary hover:text-primary dark:hover:border-primary' 
                    : 'border-white/30 text-white hover:border-white hover:bg-white/10'
                }`}
              >
                <Lock size={15} /> <span className="hidden lg:inline">Admin</span>
              </a>
              <button 
                onClick={toggleDarkMode}
                aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
                title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
                className={`p-2.5 rounded-full transition-all duration-300 hover:scale-110 flex items-center justify-center cursor-pointer shadow-sm ${
                  isScrolled 
                    ? 'bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 text-navy dark:text-white border border-gray-200 dark:border-white/20' 
                    : 'bg-white/15 hover:bg-white/25 text-white border border-white/30 backdrop-blur-sm'
                }`}
              >
                {isDarkMode ? (
                  <Sun size={20} className="text-amber-400 animate-spin-slow" />
                ) : (
                  <Moon size={20} className={isScrolled ? "text-navy" : "text-white"} />
                )}
              </button>
              <a 
                href="https://wa.me/2348120678052"
                target="_blank" rel="noopener noreferrer"
                className="relative overflow-hidden group bg-primary hover:bg-primary/90 text-white px-6 py-2.5 lg:px-8 lg:py-3 rounded-full font-heading font-extrabold transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(var(--color-primary),0.5)] text-sm lg:text-base text-center whitespace-nowrap border border-white/20 hover:border-white"
              >
                <span className="relative z-10">Hire Me</span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
              </a>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-4 md:hidden z-50">
             <button 
                onClick={toggleDarkMode}
                aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
                title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
                className={`p-2 rounded-full transition-all duration-300 flex items-center justify-center cursor-pointer ${
                  isScrolled 
                    ? 'bg-gray-100 dark:bg-white/10 text-navy dark:text-white border border-gray-200 dark:border-white/20' 
                    : 'bg-white/15 text-white border border-white/30 backdrop-blur-sm'
                }`}
              >
                {isDarkMode ? (
                  <Sun size={20} className="text-amber-400" />
                ) : (
                  <Moon size={20} className={isScrolled ? "text-navy" : "text-white"} />
                )}
              </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 transition-colors ${isScrolled || isMobileMenuOpen ? 'text-navy dark:text-white' : 'text-white drop-shadow-md'}`}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white dark:bg-navy shadow-xl border-t dark:border-white/10 py-4 md:hidden"
          >
            <ul className="flex flex-col px-6 gap-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-2 font-medium text-navy dark:text-white hover:text-primary transition-colors text-lg"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="https://i.ibb.co/kV7fszGF/Blue-Web-Developer-Resume.png"
                  download="Ezirim_Sixtus_CV.png"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 py-2 font-medium text-navy dark:text-white hover:text-primary transition-colors text-lg"
                >
                  <Download size={20} className="text-primary" /> Download CV
                </a>
              </li>
              <li>
                <a
                  href="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 py-2 font-medium text-navy dark:text-white hover:text-primary transition-colors text-lg"
                >
                  <Lock size={20} /> Admin Dashboard
                </a>
              </li>
              <li className="pt-4 pb-2">
                 <a 
                  href="https://wa.me/2348120678052"
                  target="_blank" rel="noopener noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-full font-heading font-semibold transition-all shadow-lg shadow-primary/30 w-full text-center block"
                >
                  Hire Me
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
