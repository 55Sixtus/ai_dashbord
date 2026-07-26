import React from 'react';
import { Download, Printer, ArrowLeft, Mail, Phone, MapPin, Globe, CheckCircle2, Briefcase, GraduationCap, Award, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export function CVPage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-navy/90 text-navy dark:text-white transition-colors py-10 px-4 sm:px-6 lg:px-8">
      {/* Top Action Bar */}
      <div className="max-w-4xl mx-auto mb-8 flex flex-wrap items-center justify-between gap-4 print:hidden">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-white/10 hover:bg-gray-100 dark:hover:bg-white/20 text-navy dark:text-white font-medium border border-gray-200 dark:border-white/10 transition-colors shadow-sm"
        >
          <ArrowLeft size={18} /> Back to Portfolio
        </Link>

        <div className="flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-white/10 hover:bg-gray-100 dark:hover:bg-white/20 text-navy dark:text-white font-medium border border-gray-200 dark:border-white/10 transition-colors shadow-sm cursor-pointer"
          >
            <Printer size={18} /> Print / Save PDF
          </button>
          
          <a
            href="https://i.ibb.co/kV7fszGF/Blue-Web-Developer-Resume.png"
            download="Ezirim_Sixtus_CV.png"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold shadow-lg shadow-primary/30 transition-all transform hover:scale-105"
          >
            <Download size={18} /> Download Resume
          </a>
        </div>
      </div>

      {/* Visual Resume Image Card */}
      <div className="max-w-4xl mx-auto mb-10 bg-white dark:bg-navy p-4 sm:p-6 rounded-2xl shadow-xl border border-gray-200 dark:border-white/10 overflow-hidden print:hidden">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100 dark:border-white/10">
          <div>
            <h2 className="text-lg font-bold text-navy dark:text-white font-heading">Uploaded CV / Resume Image</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">Official Blue Web Developer Resume</p>
          </div>
          <a 
            href="https://i.ibb.co/kV7fszGF/Blue-Web-Developer-Resume.png" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline bg-primary/10 px-3 py-1.5 rounded-lg"
          >
            <ExternalLink size={14} /> Open Full High-Res Image
          </a>
        </div>
        <div className="relative group rounded-xl overflow-hidden border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-navy/50">
          <img 
            src="https://i.ibb.co/kV7fszGF/Blue-Web-Developer-Resume.png" 
            alt="Blue Web Developer Resume - Ezirim Sixtus" 
            className="w-full h-auto object-contain max-h-[900px] mx-auto rounded-lg shadow-md"
          />
        </div>
      </div>

      {/* Main Resume Container */}
      <div className="max-w-4xl mx-auto bg-white dark:bg-navy p-8 sm:p-12 rounded-2xl shadow-xl border border-gray-200 dark:border-white/10 print:shadow-none print:border-none print:p-0 print:bg-white print:text-black">
        
        {/* Header */}
        <div className="border-b border-gray-200 dark:border-white/10 pb-8 mb-8 print:border-gray-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-navy dark:text-white print:text-black mb-2">
                EZIRIM SIXTUS GREAT
              </h1>
              <p className="text-xl font-semibold text-primary dark:text-accent print:text-blue-700">
                Professional Website Developer & Tech Lead
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-300 print:text-gray-700 mt-1">
                Founder & Lead Developer at Sixtus Tech Hub
              </p>
            </div>

            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300 print:text-gray-800">
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-primary print:text-black" />
                <a href="mailto:sixtusgreat@gmail.com" className="hover:underline">sixtusgreat@gmail.com</a>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} className="text-primary print:text-black" />
                <a href="https://wa.me/2348120678052" className="hover:underline">+234 812 067 8052</a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-primary print:text-black" />
                <span>Nigeria</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe size={16} className="text-primary print:text-black" />
                <a href="https://sixtustechhub.com" className="hover:underline">sixtustechhub.com</a>
              </div>
            </div>
          </div>
        </div>

        {/* Professional Summary */}
        <div className="mb-8">
          <h2 className="text-lg font-bold font-heading text-navy dark:text-white print:text-black uppercase tracking-wider mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary print:bg-black"></span>
            Professional Summary
          </h2>
          <p className="text-gray-700 dark:text-gray-300 print:text-gray-800 leading-relaxed">
            Results-driven Website Developer, Designer, and Tech Lead with over 5 years of experience building high-performance, conversion-focused websites and scalable web applications. Expert in React, TypeScript, Node.js, Supabase, and Tailwind CSS. Proven track record of delivering over 150+ successful client projects that enhance online presence, lead generation, and revenue.
          </p>
        </div>

        {/* Technical Skills */}
        <div className="mb-8">
          <h2 className="text-lg font-bold font-heading text-navy dark:text-white print:text-black uppercase tracking-wider mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary print:bg-black"></span>
            Technical Expertise & Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-gray-50 dark:bg-white/5 p-4 rounded-xl border border-gray-100 dark:border-white/10 print:bg-gray-100 print:border-none">
              <h3 className="font-semibold text-primary dark:text-accent print:text-black mb-2 text-sm uppercase tracking-wide">Frontend Development</h3>
              <p className="text-sm text-gray-700 dark:text-gray-300 print:text-gray-800">
                React.js, TypeScript, Next.js, HTML5, CSS3, JavaScript (ES6+), Tailwind CSS, Framer Motion, Responsive Design
              </p>
            </div>
            <div className="bg-gray-50 dark:bg-white/5 p-4 rounded-xl border border-gray-100 dark:border-white/10 print:bg-gray-100 print:border-none">
              <h3 className="font-semibold text-primary dark:text-accent print:text-black mb-2 text-sm uppercase tracking-wide">Backend & Databases</h3>
              <p className="text-sm text-gray-700 dark:text-gray-300 print:text-gray-800">
                Supabase, PostgreSQL, Node.js, Express, RESTful APIs, Database Schema Design, Authentication & Security
              </p>
            </div>
            <div className="bg-gray-50 dark:bg-white/5 p-4 rounded-xl border border-gray-100 dark:border-white/10 print:bg-gray-100 print:border-none">
              <h3 className="font-semibold text-primary dark:text-accent print:text-black mb-2 text-sm uppercase tracking-wide">Deployment & Tools</h3>
              <p className="text-sm text-gray-700 dark:text-gray-300 print:text-gray-800">
                Git, GitHub, Netlify, Vercel, Vite, NPM, Cloud Hosting, Custom Domains & DNS Configuration
              </p>
            </div>
            <div className="bg-gray-50 dark:bg-white/5 p-4 rounded-xl border border-gray-100 dark:border-white/10 print:bg-gray-100 print:border-none">
              <h3 className="font-semibold text-primary dark:text-accent print:text-black mb-2 text-sm uppercase tracking-wide">Specializations</h3>
              <p className="text-sm text-gray-700 dark:text-gray-300 print:text-gray-800">
                Custom Web Applications, Admin Dashboards, SEO Optimization, Conversion Optimization, UI/UX Design
              </p>
            </div>
          </div>
        </div>

        {/* Work Experience */}
        <div className="mb-8">
          <h2 className="text-lg font-bold font-heading text-navy dark:text-white print:text-black uppercase tracking-wider mb-4 flex items-center gap-2">
            <Briefcase size={18} className="text-primary print:text-black" />
            Professional Experience
          </h2>

          <div className="space-y-6">
            <div className="border-l-2 border-primary/30 pl-4 py-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                <h3 className="text-base font-bold text-navy dark:text-white print:text-black">
                  Founder & Lead Website Developer
                </h3>
                <span className="text-xs font-semibold px-2.5 py-1 rounded bg-primary/10 text-primary print:bg-gray-200 print:text-black w-fit">
                  2020 – Present
                </span>
              </div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-300 print:text-gray-700 mb-2">
                Sixtus Tech Hub | Remote / Nigeria
              </p>
              <ul className="list-disc list-inside space-y-1 text-sm text-gray-700 dark:text-gray-300 print:text-gray-800">
                <li>Designed and engineered 150+ bespoke websites and web platforms for global and local clients.</li>
                <li>Integrated full-stack features including Supabase backend databases, custom admin dashboards, and dynamic content management engines.</li>
                <li>Optimized web speed and performance metrics achieving sub-second load times and 95+ Google Lighthouse scores.</li>
                <li>Provided continuous technical consulting, domain management, hosting setup, and digital strategy to businesses.</li>
              </ul>
            </div>

            <div className="border-l-2 border-primary/30 pl-4 py-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                <h3 className="text-base font-bold text-navy dark:text-white print:text-black">
                  Senior Full-Stack Web Engineer
                </h3>
                <span className="text-xs font-semibold px-2.5 py-1 rounded bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-300 print:bg-gray-200 print:text-black w-fit">
                  2021 – 2023
                </span>
              </div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-300 print:text-gray-700 mb-2">
                Digital Solutions Agency
              </p>
              <ul className="list-disc list-inside space-y-1 text-sm text-gray-700 dark:text-gray-300 print:text-gray-800">
                <li>Architected responsive web applications using React, TypeScript, and serverless backends.</li>
                <li>Collaborated with design teams to translate UI/UX wireframes into pixel-perfect interactive web interfaces.</li>
                <li>Implemented REST APIs, OAuth authentication, and database schemas.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Education & Certification */}
        <div>
          <h2 className="text-lg font-bold font-heading text-navy dark:text-white print:text-black uppercase tracking-wider mb-4 flex items-center gap-2">
            <GraduationCap size={18} className="text-primary print:text-black" />
            Education & Qualifications
          </h2>
          <div className="space-y-3 text-sm text-gray-700 dark:text-gray-300 print:text-gray-800">
            <div>
              <p className="font-bold text-navy dark:text-white print:text-black">B.Sc. in Computer Science / Information Technology</p>
              <p className="text-xs text-gray-500 print:text-gray-600">Higher Institution | Graduated with Honors</p>
            </div>
            <div>
              <p className="font-bold text-navy dark:text-white print:text-black">Certified Full-Stack Web Development & Cloud Architecture</p>
              <p className="text-xs text-gray-500 print:text-gray-600">Professional Engineering Certifications</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
