export const DEFAULT_HERO_CONTENT = {
  slides: [
    {
      title: "Building Modern Websites That Grow Your Business",
      highlight: "Grow Your Business",
      subtitle: "Transform your digital presence with high-converting, beautifully engineered web applications tailored for your brand.",
      primaryCtaText: "Explore My Projects",
      primaryCtaLink: "#projects"
    },
    {
      title: "Custom Full-Stack Development & E-Commerce",
      highlight: "Full-Stack Development",
      subtitle: "From custom web platforms to scalable e-commerce stores, I deliver performance-driven solutions with speed and precision.",
      primaryCtaText: "Get Free Consultation",
      primaryCtaLink: "#contact"
    },
    {
      title: "Intuitive UI/UX Design & High-Performance Code",
      highlight: "Intuitive UI/UX Design",
      subtitle: "Merging aesthetics with function to create flawless user experiences across mobile, tablet, and desktop.",
      primaryCtaText: "View Services",
      primaryCtaLink: "#services"
    }
  ],
  trustIndicators: [
    { value: "50+", label: "Projects Completed" },
    { value: "100%", label: "Client Satisfaction" },
    { value: "5+ Yrs", label: "Industry Experience" },
    { value: "24/7", label: "Support & Maintenance" }
  ],
  name: "Ezirim Sixtus",
  role: "Software Engineer & Tech Lead",
  image: "https://i.ibb.co/FkrYpFL8/5d8e81b8-b3da-4e31-94be-1b747d50d5b7.png",
  status: "Available for Work",
  cvUrl: "https://i.ibb.co/kV7fszGF/Blue-Web-Developer-Resume.png"
};

export const DEFAULT_ABOUT_CONTENT = {
  title: "Crafting Digital Experiences That Drive Results",
  subtitle: "About Sixtus Tech Hub",
  cvUrl: "https://i.ibb.co/kV7fszGF/Blue-Web-Developer-Resume.png",
  paragraphs: [
    "I am Ezirim Sixtus, a passionate Website Developer and Designer dedicated to helping businesses establish a commanding online presence.",
    "At Sixtus Tech Hub, I don't just build websites; I engineer digital solutions that solve real business problems. Whether you need to generate more leads, sell products online, or simply build trust with your audience, I have the expertise to make it happen.",
    "With a strong background in modern web frameworks, user experience design, and digital strategy, I collaborate closely with clients to deliver bespoke websites that stand out in a competitive market."
  ]
};

export const DEFAULT_SERVICES_CONTENT = {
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

export const DEFAULT_SKILLS_CONTENT = {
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

export const DEFAULT_SECTION_CONTENT: Record<string, any> = {
  hero: DEFAULT_HERO_CONTENT,
  about: DEFAULT_ABOUT_CONTENT,
  services: DEFAULT_SERVICES_CONTENT,
  skills: DEFAULT_SKILLS_CONTENT,
};
