import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Moon, Sun, ChevronRight, Search } from 'lucide-react';
import Button from '../common/Button';

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Courses', path: '/courses' },
    { name: 'Resources', path: '/resources' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-primary text-white py-2 text-center text-xs font-bold uppercase tracking-widest z-[60] relative">
        🚀 Freshman Courses Now Available! Join 15,000+ Students Learning Smarter.
      </div>

      <nav className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/80 dark:bg-dark/80 backdrop-blur-md shadow-lg py-3' 
          : 'bg-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl group-hover:rotate-12 transition-transform">K</div>
            <span className="text-xl font-bold tracking-tight text-dark dark:text-white">
              KMD <span className="text-primary">Academy</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className={`font-bold text-sm transition-colors ${
                  location.pathname === link.path 
                    ? 'text-primary' 
                    : 'text-gray-600 hover:text-primary dark:text-gray-400 dark:hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleDarkMode}
              className="p-2.5 bg-gray-100 dark:bg-white/5 rounded-xl text-gray-500 dark:text-gray-400 hover:text-primary transition-all"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <div className="hidden sm:flex items-center gap-3">
              <Link to="/login">
                <Button variant="ghost" size="sm">Login</Button>
              </Link>
              <Link to="/signup">
                <Button size="sm">Sign Up</Button>
              </Link>
            </div>
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2.5 bg-gray-100 dark:bg-white/5 rounded-xl text-gray-500 dark:text-gray-400"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <MobileMenu 
            onClose={() => setIsMobileMenuOpen(false)} 
            navLinks={navLinks} 
            darkMode={darkMode}
            toggleDarkMode={toggleDarkMode}
          />
        )}
      </AnimatePresence>
    </>
  );
};

const MobileMenu = ({ onClose, navLinks, darkMode, toggleDarkMode }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: '100%' }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-0 z-[100] bg-white dark:bg-dark flex flex-col"
    >
      <div className="p-6 flex justify-between items-center border-b border-gray-100 dark:border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl">K</div>
          <span className="text-xl font-bold tracking-tight text-dark dark:text-white">KMD Academy</span>
        </div>
        <button onClick={onClose} className="p-2.5 bg-gray-100 dark:bg-white/5 rounded-xl text-gray-500 dark:text-gray-400">
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 p-6 space-y-6 overflow-y-auto">
        <div className="space-y-4">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              onClick={onClose}
              className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-white/5 text-lg font-bold text-dark dark:text-white"
            >
              {link.name}
              <ChevronRight size={20} className="text-primary" />
            </Link>
          ))}
        </div>

        <div className="pt-6 border-t border-gray-100 dark:border-white/5 space-y-4">
          <Link to="/login" onClick={onClose}>
            <Button variant="outline" className="w-full mb-4">Login</Button>
          </Link>
          <Link to="/signup" onClick={onClose}>
            <Button className="w-full">Sign Up</Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default Navbar;
