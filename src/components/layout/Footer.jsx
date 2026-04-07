import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Youtube, Instagram, Mail, Phone, MapPin, ChevronRight } from 'lucide-react';
import Button from '../common/Button';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white pt-24 pb-12 overflow-hidden relative">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -ml-48 -mb-48"></div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
        {/* Brand */}
        <div className="col-span-1 md:col-span-2 lg:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl">K</div>
            <span className="text-2xl font-bold tracking-tight">KMD <span className="text-primary">Academy</span></span>
          </Link>
          <p className="text-gray-400 mb-8 max-w-sm leading-relaxed">
            Empowering freshman university students in Ethiopia with smart learning tools, expert tutorials, and high-quality study materials.
          </p>
          <div className="flex items-center gap-4">
            {[Facebook, Twitter, Youtube, Instagram].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-bold mb-8">Quick Links</h4>
          <ul className="space-y-4 text-gray-400">
            {['Home', 'Courses', 'Resources', 'About', 'Contact'].map((link) => (
              <li key={link}>
                <Link to={`/${link.toLowerCase()}`} className="flex items-center gap-2 hover:text-primary transition-colors group">
                  <ChevronRight size={14} className="text-primary opacity-0 group-hover:opacity-100 transition-all" />
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-lg font-bold mb-8">Support</h4>
          <ul className="space-y-4 text-gray-400">
            {['Help Center', 'Privacy Policy', 'Terms of Service', 'FAQ', 'Student Dashboard'].map((link) => (
              <li key={link}>
                <Link to="#" className="flex items-center gap-2 hover:text-primary transition-colors group">
                  <ChevronRight size={14} className="text-primary opacity-0 group-hover:opacity-100 transition-all" />
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-lg font-bold mb-8">Contact Us</h4>
          <ul className="space-y-6 text-gray-400">
            <li className="flex items-start gap-4">
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-primary shrink-0">
                <MapPin size={18} />
              </div>
              <p className="text-sm">Addis Ababa, Ethiopia<br />Bole Sub-city, Woreda 03</p>
            </li>
            <li className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-primary shrink-0">
                <Phone size={18} />
              </div>
              <p className="text-sm">+251 911 223 344</p>
            </li>
            <li className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-primary shrink-0">
                <Mail size={18} />
              </div>
              <p className="text-sm">support@kmdacademy.com</p>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-12 mt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
        <p className="text-gray-500 text-sm">
          © {currentYear} KMD Student Academy. All rights reserved.
        </p>
        <div className="flex items-center gap-8 text-gray-500 text-sm">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
