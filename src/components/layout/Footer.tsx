import { Github, Linkedin, Facebook, Instagram, Youtube, MessagesSquare } from 'lucide-react';
import logo from '@/assets/images/sixtus_tech_hub_logo_1783582131935.jpg';

export function Footer() {
  return (
    <footer className="bg-navy pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-3 mb-6">
              <img src={logo} alt="Sixtus Tech Hub" className="w-10 h-10 rounded-lg object-cover" />
              <span className="font-heading font-bold text-xl tracking-tight text-white">
                Sixtus Tech Hub
              </span>
            </a>
            <p className="text-gray-400 mb-6 max-w-sm">
              We Design. You Grow. Everywhere. Professional digital solutions for modern businesses.
            </p>
            <div className="flex gap-4">
              {[Github, Linkedin, Facebook, Instagram, Youtube, MessagesSquare].map((Icon, idx) => (
                <a key={idx} href="#" className="text-gray-400 hover:text-primary transition-colors">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 font-heading">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Portfolio', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-gray-400 hover:text-white transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 font-heading">Services</h4>
            <ul className="space-y-4">
              {['Website Design', 'E-Commerce', 'Landing Pages', 'Redesign', 'Branding'].map((service) => (
                <li key={service}>
                  <a href="#services" className="text-gray-400 hover:text-white transition-colors">{service}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 font-heading">Newsletter</h4>
            <p className="text-gray-400 mb-4">Subscribe to get the latest web design tips.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 w-full text-white focus:outline-none focus:border-primary transition-colors"
              />
              <button type="submit" className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                Subscribe
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Sixtus Tech Hub. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="/login" className="hover:text-white transition-colors">Admin Login</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
