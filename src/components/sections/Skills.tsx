import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { useContent } from '@/hooks/useContent';

const initialSkillsContent = {
  title: "Technical Expertise",
  subtitle: "My Skills",
  categories: [
    {
      title: "Development",
      skills: [
        { name: "Python", level: 90 },
        { name: "Django", level: 85 },
        { name: "PHP", level: 80 },
        { name: "JavaScript", level: 95 },
        { name: "HTML5 / CSS3", level: 100 },
        { name: "Bootstrap / Tailwind", level: 95 },
        { name: "Supabase / SQL", level: 85 },
        { name: "REST APIs", level: 90 },
      ]
    },
    {
      title: "Design",
      skills: [
        { name: "UI/UX Design", level: 90 },
        { name: "Figma", level: 95 },
        { name: "Logo Design", level: 80 },
        { name: "Brand Identity", level: 85 },
        { name: "Website Prototyping", level: 95 },
      ]
    },
    {
      title: "Tools & Platforms",
      skills: [
        { name: "Google AI Studio", level: 85 },
        { name: "GitHub", level: 90 },
        { name: "VS Code", level: 100 },
        { name: "WordPress", level: 90 },
        { name: "Supabase", level: 85 },
      ]
    }
  ]
};

export function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const { content } = useContent('skills', initialSkillsContent);
  const { title, subtitle, categories } = content;

  return (
    <section id="skills" className="py-24 bg-white dark:bg-navy relative">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-secondary dark:text-accent font-semibold tracking-wide uppercase text-sm md:text-base mb-3">{subtitle}</h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-navy dark:text-white mb-6">{title}</h3>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {categories.map((category: any, catIdx: number) => (
            <motion.div
              key={catIdx}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: catIdx * 0.2 }}
            >
              <h4 className="text-2xl font-bold text-navy dark:text-white mb-8 border-b-2 border-primary/20 pb-4 inline-block">
                {category.title}
              </h4>
              <div className="space-y-6">
                {category.skills.map((skill: any, idx: number) => (
                  <div key={idx}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-gray-700 dark:text-gray-300">{skill.name}</span>
                      <span className="text-gray-500 font-mono text-sm">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-100 dark:bg-white/5 rounded-full h-2.5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: 0.5 + (idx * 0.1), ease: "easeOut" }}
                        className="bg-primary h-2.5 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
