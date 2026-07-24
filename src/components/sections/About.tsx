import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { useEffect, useState } from 'react';
import { useContent } from '@/hooks/useContent';

const initialAboutContent = {
  title: "Crafting Digital Experiences That Drive Results",
  subtitle: "About Sixtus Tech Hub",
  paragraphs: [
    "I am Ezirim Sixtus, a passionate Website Developer and Designer dedicated to helping businesses establish a commanding online presence.",
    "At Sixtus Tech Hub, I don't just build websites; I engineer digital solutions that solve real business problems. Whether you need to generate more leads, sell products online, or simply build trust with your audience, I have the expertise to make it happen.",
    "My approach combines world-class design aesthetics with robust, cutting-edge development practices to ensure your website is not only beautiful but also fast, secure, and optimized for search engines."
  ],
  stats: [
    { label: "Projects Completed", value: 150, suffix: "+" },
    { label: "Happy Clients", value: 120, suffix: "+" },
    { label: "Years Experience", value: 5, suffix: "+" },
    { label: "Client Satisfaction", value: 100, suffix: "%" },
  ]
};

function Counter({ end, suffix = "", duration = 2000 }: { end: number, suffix?: string, duration?: number }) {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true });

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    if (inView) {
      window.requestAnimationFrame(step);
    }
  }, [inView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const { content } = useContent('about', initialAboutContent);
  const { title, subtitle, paragraphs, stats } = content;

  return (
    <section id="about" className="py-24 bg-white dark:bg-navy relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left: Content */}
          <motion.div 
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <h2 className="text-secondary dark:text-accent font-semibold tracking-wide uppercase text-sm md:text-base mb-3">{subtitle}</h2>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-navy dark:text-white mb-6 leading-tight">
              {title}
            </h3>
            <div className="space-y-4 text-lg text-gray-600 dark:text-gray-300">
              {paragraphs.map((p: string, idx: number) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </motion.div>

          {/* Right: Stats Grid */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 w-full grid grid-cols-2 gap-6"
          >
            {stats.map((stat: any, idx: number) => (
              <div 
                key={idx} 
                className="bg-gray-50 dark:bg-navy/50 p-8 rounded-2xl border border-gray-100 dark:border-white/10 text-center hover:shadow-xl hover:border-primary/50 transition-all group"
              >
                <div className="text-4xl md:text-5xl font-black text-primary mb-2 group-hover:scale-110 transition-transform">
                  <Counter end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-sm md:text-base font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
