import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Send, MapPin, Phone, Mail, ChevronDown } from 'lucide-react';
import { useMessages } from '@/hooks/useMessages';

export function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  
  const { addMessage } = useMessages();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    businessName: '',
    projectType: 'Website Design',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Save to local storage for Admin dashboard
    addMessage(formData);
    
    // Construct mailto link
    const subject = encodeURIComponent(`New Project Inquiry from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Business Name: ${formData.businessName}
Project Type: ${formData.projectType}

Message:
${formData.message}`);

    // Trigger email client
    window.location.href = `mailto:greatezirim8@gmail.com?subject=${subject}&body=${body}`;
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      businessName: '',
      projectType: 'Website Design',
      message: ''
    });
    
    alert('Message saved and opening your email client!');
  };

  return (
    <section id="contact" className="py-24 bg-white dark:bg-navy relative border-t border-gray-100 dark:border-white/5">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16">
          
          <motion.div 
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <h2 className="text-secondary dark:text-accent font-semibold tracking-wide uppercase text-sm md:text-base mb-3">Get In Touch</h2>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-navy dark:text-white mb-6">
              Let's Build Something Great Together
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-12">
              Ready to transform your digital presence? Fill out the form, and I'll get back to you within 24 hours to discuss your project.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-4 rounded-xl text-primary">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-navy dark:text-white mb-1">Email</h4>
                  <p className="text-gray-600 dark:text-gray-400">greatezirim8@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-4 rounded-xl text-primary">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-navy dark:text-white mb-1">Phone</h4>
                  <p className="text-gray-600 dark:text-gray-400">+2348120678052</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-4 rounded-xl text-primary">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-navy dark:text-white mb-1">Location</h4>
                  <p className="text-gray-600 dark:text-gray-400">Victory Road, off command Road Lagos State Nigeria</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1"
          >
            <div className="bg-gray-50 dark:bg-navy/50 p-8 md:p-10 rounded-3xl border border-gray-100 dark:border-white/10 shadow-lg">
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Name</label>
                    <input 
                      name="Name" 
                      type="text" 
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-white dark:bg-navy/50 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors dark:text-white" 
                      placeholder="John Doe" 
                      required 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Email</label>
                    <input 
                      name="Email" 
                      type="email" 
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-white dark:bg-navy/50 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors dark:text-white" 
                      placeholder="john@example.com" 
                      required 
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Phone</label>
                    <input 
                      name="Phone" 
                      type="tel" 
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-white dark:bg-navy/50 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors dark:text-white" 
                      placeholder="+2348120678052" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Business Name</label>
                    <input 
                      name="Business Name" 
                      type="text" 
                      value={formData.businessName}
                      onChange={e => setFormData({...formData, businessName: e.target.value})}
                      className="w-full bg-white dark:bg-navy/50 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors dark:text-white" 
                      placeholder="Company LLC" 
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Project Type</label>
                  <div className="relative">
                    <select 
                      name="Project Type" 
                      value={formData.projectType}
                      onChange={e => setFormData({...formData, projectType: e.target.value})}
                      className="w-full bg-white dark:bg-navy/50 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors dark:text-white appearance-none pr-10"
                    >
                      <option>Website Design</option>
                      <option>E-Commerce</option>
                      <option>Web App</option>
                      <option>Other</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Message</label>
                  <textarea 
                    name="Message" 
                    rows={4} 
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-white dark:bg-navy/50 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors dark:text-white resize-none" 
                    placeholder="Tell me about your project..." 
                    required
                  ></textarea>
                </div>

                <button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-heading font-semibold transition-all shadow-lg shadow-primary/30 flex items-center justify-center gap-2 text-lg">
                  Start My Project <Send size={20} />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
