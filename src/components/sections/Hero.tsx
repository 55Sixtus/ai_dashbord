import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Download, FileText } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useContent } from '@/hooks/useContent';

const initialHeroContent = {
  slides: [
    {
      headline: "Hi, I'm Ezirim Sixtus",
      subheadline: "Professional Website Developer & Designer Helping Businesses Grow Online",
      description: "I create modern, responsive, and conversion-focused websites that attract customers, build trust, and increase revenue.",
      cta1: "Hire Me",
      cta2: "View Portfolio"
    },
    {
      headline: "Professional Websites That Grow Businesses",
      subheadline: "Your 24/7 Digital Salesperson",
      description: "Get a website that works 24/7 to generate leads, build credibility, and increase sales.",
      cta1: "Start Your Project",
      cta2: "View Services"
    },
    {
      headline: "Transform Your Online Presence",
      subheadline: "Built for Speed and Performance",
      description: "Modern websites built for speed, performance, and growth. Let's make your brand stand out.",
      cta1: "Get A Free Consultation",
      cta2: "Learn More"
    }
  ],
  trustIndicators: [
    "Responsive Design", "SEO Optimized", "Fast Loading", "Mobile Friendly", "Professional Support"
  ],
  name: "Ezirim Sixtus",
  role: "Software Engineer & Tech Lead",
  image: "https://i.ibb.co/FkrYpFL8/5d8e81b8-b3da-4e31-94be-1b747d50d5b7.png",
  status: "Available for Work",
  cvUrl: "https://i.ibb.co/kV7fszGF/Blue-Web-Developer-Resume.png"
};

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { content } = useContent('hero', initialHeroContent);
  const { slides, trustIndicators, name, role, image, status, cvUrl = "https://i.ibb.co/kV7fszGF/Blue-Web-Developer-Resume.png" } = content;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-light dark:bg-navy transition-colors"
    >
      {/* Top Banner Image */}
      <img 
        src="https://i.ibb.co/DPCT729H/eddf3c75-a17e-4360-b952-9d4731e57aaf.jpg" 
        alt="Top Banner" 
        className="absolute top-0 left-0 w-full h-[300px] object-cover z-0 opacity-80" 
      />

      {/* Background elements */}
      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-primary/20 blur-3xl mix-blend-multiply dark:mix-blend-screen opacity-70 animate-blob z-0"></div>
      <div className="absolute top-40 -left-20 w-72 h-72 rounded-full bg-accent/20 blur-3xl mix-blend-multiply dark:mix-blend-screen opacity-70 animate-blob animation-delay-2000 z-0"></div>
      <div className="absolute -bottom-40 right-20 w-80 h-80 rounded-full bg-secondary/20 blur-3xl mix-blend-multiply dark:mix-blend-screen opacity-70 animate-blob animation-delay-4000 z-0"></div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left pt-12 lg:pt-0">
            <div className="relative h-[420px] sm:h-[320px] lg:h-[350px]">
              {slides.map((slide: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ 
                    opacity: currentSlide === index ? 1 : 0, 
                    y: currentSlide === index ? 0 : 20,
                    pointerEvents: currentSlide === index ? 'auto' : 'none'
                  }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className="absolute top-0 left-0 w-full"
                >
                  <h2 className="text-secondary dark:text-accent font-semibold tracking-wide uppercase text-sm md:text-base mb-3">
                    {slide.subheadline}
                  </h2>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-navy dark:text-white leading-tight mb-6 font-heading">
                    {slide.headline}
                  </h1>
                  <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-xl mx-auto lg:mx-0">
                    {slide.description}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3">
                    <a 
                      href={slide.cta1 === "Hire Me" ? "https://wa.me/2348120678052" : "#contact"} 
                      target={slide.cta1 === "Hire Me" ? "_blank" : undefined}
                      rel={slide.cta1 === "Hire Me" ? "noopener noreferrer" : undefined}
                      className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white px-7 py-3.5 rounded-full font-heading font-semibold transition-all transform hover:-translate-y-1 shadow-lg shadow-primary/30 flex items-center justify-center gap-2 text-base md:text-lg"
                    >
                      {slide.cta1}
                      <ArrowRight size={20} />
                    </a>
                    <a 
                      href="#portfolio" 
                      className="w-full sm:w-auto bg-white dark:bg-white/10 dark:text-white border border-gray-200 dark:border-white/20 hover:bg-gray-50 dark:hover:bg-white/20 text-navy px-7 py-3.5 rounded-full font-heading font-semibold transition-all flex items-center justify-center text-base md:text-lg"
                    >
                      {slide.cta2}
                    </a>
                    <a 
                      href={cvUrl}
                      download="Ezirim_Sixtus_CV.png"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto bg-accent/15 hover:bg-accent/25 text-navy dark:text-accent border border-accent/40 px-6 py-3.5 rounded-full font-heading font-semibold transition-all flex items-center justify-center gap-2 text-base shadow-sm hover:scale-105"
                    >
                      <Download size={18} />
                      Download CV
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Slider Dots */}
            <div className="flex justify-center lg:justify-start gap-2 mt-8 lg:mt-4">
              {slides.map((_: any, idx: number) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentSlide === idx ? 'w-8 bg-primary' : 'w-2 bg-gray-300 dark:bg-gray-600'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-3">
              {trustIndicators.map((indicator: string, idx: number) => (
                <div key={idx} className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-300">
                  <CheckCircle2 className="text-accent w-4 h-4" />
                  {indicator}
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <motion.div 
            initial={{ opacity: 0, x: 100, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ 
              duration: 1, 
              delay: 0.2,
              type: "spring",
              stiffness: 50,
              damping: 15
            }}
            className="flex-1 relative w-full max-w-lg mx-auto lg:max-w-none mt-12 lg:mt-0"
          >
            <div className="relative z-10 w-full aspect-square md:aspect-[4/5] rounded-[2rem] overflow-hidden glassmorphism p-2 shadow-2xl group">
              <motion.img 
                src={image} 
                alt={name}
                animate={{ y: [-15, 15, -15], scale: [1, 1.05, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="w-full h-full object-cover rounded-xl"
              />

              {/* Name Overlay */}
              <div className="absolute bottom-4 left-4 right-4 z-20">
                <div className="glassmorphism bg-white/90 dark:bg-navy/90 backdrop-blur-md px-6 py-4 rounded-xl border border-white/20 shadow-lg transform transition-transform duration-300 group-hover:-translate-y-2">
                  <h3 className="font-heading font-extrabold text-2xl text-navy dark:text-white mb-1">
                    {name}
                  </h3>
                  <p className="text-primary font-medium text-sm">
                    {role}
                  </p>
                </div>
              </div>
              
              {/* Floating UI Elements */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 left-2 sm:-left-6 z-20 glassmorphism bg-white/80 dark:bg-navy/80 px-4 py-3 rounded-xl flex items-center gap-3"
              >
                <div className="bg-green-500/20 p-2 rounded-full">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-ping"></div>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Status</p>
                  <p className="text-sm font-bold text-navy dark:text-white">{status}</p>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-10 right-2 sm:-right-6 z-20 glassmorphism bg-white/80 dark:bg-navy/80 px-5 py-4 rounded-xl text-center"
              >
                <p className="text-2xl font-black text-primary mb-1">100%</p>
                <p className="text-xs font-semibold text-gray-600 dark:text-gray-300">Client Satisfaction</p>
              </motion.div>
            </div>
            
            {/* Background Glow behind image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/20 blur-[100px] rounded-full -z-10"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
