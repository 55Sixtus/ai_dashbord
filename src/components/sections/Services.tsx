import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Code2, MonitorSmartphone, ShoppingCart, LayoutTemplate, PenTool, LayoutDashboard, Globe, Smartphone, Database, Server, Settings, Zap } from 'lucide-react';
import { useContent } from '@/hooks/useContent';

const iconMap: Record<string, any> = {
  MonitorSmartphone,
  Code2,
  ShoppingCart,
  LayoutTemplate,
  LayoutDashboard,
  PenTool,
  Globe,
  Smartphone,
  Database,
  Server,
  Settings,
  Zap
};

const initialServicesContent = {
  title: "Premium Digital Services",
  subtitle: "What I Do",
  description: "I provide end-to-end digital solutions tailored to elevate your brand and drive measurable business growth.",
  items: [
    {
      icon: "MonitorSmartphone",
      title: "Website Design",
      description: "Professional business websites that build trust and convert visitors into loyal customers."
    },
    {
      icon: "Code2",
      title: "Website Development",
      description: "Fast, secure, and scalable websites built with modern technologies for optimal performance."
    },
    {
      icon: "ShoppingCart",
      title: "E-Commerce Development",
      description: "Robust online stores designed to increase sales, manage inventory, and provide seamless checkout."
    },
    {
      icon: "LayoutTemplate",
      title: "Landing Pages",
      description: "High-converting marketing pages tailored for your specific ad campaigns and product launches."
    },
    {
      icon: "LayoutDashboard",
      title: "Website Redesign",
      description: "Transform outdated websites into modern, fast-loading, and responsive digital experiences."
    },
    {
      icon: "PenTool",
      title: "Branding & Identity",
      description: "Professional visual branding that sets you apart from competitors and resonates with your audience."
    }
  ]
};

export function Services() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const { content } = useContent('services', initialServicesContent);
  const { title, subtitle, description, items } = content;

  return (
    <section id="services" className="py-24 bg-gray-50 dark:bg-navy/90 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-secondary dark:text-accent font-semibold tracking-wide uppercase text-sm md:text-base mb-3">{subtitle}</h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-navy dark:text-white mb-6">{title}</h3>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            {description}
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((service: any, index: number) => {
            const IconComponent = iconMap[service.icon] || Code2;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white dark:bg-navy border border-gray-100 dark:border-white/10 rounded-2xl p-8 hover:shadow-xl hover:border-primary/50 transition-all group"
              >
                <div className="w-16 h-16 bg-blue-50 dark:bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                  <IconComponent size={32} className="text-primary group-hover:text-white transition-colors" />
                </div>
                <h4 className="text-xl font-bold text-navy dark:text-white mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
      
      {/* Background Decorative elements */}
      <div className="absolute top-40 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-40 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl -z-10"></div>
    </section>
  );
}
