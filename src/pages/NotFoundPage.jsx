import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Home, ChevronLeft, Search } from 'lucide-react';
import Button from '../components/common/Button';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface dark:bg-dark px-6">
      <div className="text-center max-w-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative mb-12"
        >
          <h1 className="text-[12rem] font-extrabold text-primary/10 leading-none">404</h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-48 h-48 bg-primary rounded-full flex items-center justify-center text-white shadow-2xl shadow-primary/40">
              <Search size={80} />
            </div>
          </div>
        </motion.div>
        
        <h2 className="text-4xl font-extrabold text-dark dark:text-white mb-6">Oops! Page Not Found</h2>
        <p className="text-lg text-gray-500 dark:text-gray-400 mb-12 leading-relaxed">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        
        <div className="flex flex-wrap justify-center gap-6">
          <Link to="/">
            <Button size="lg" className="px-10 flex items-center gap-2">
              <Home size={20} /> Back to Home
            </Button>
          </Link>
          <button 
            onClick={() => window.history.back()}
            className="px-10 py-4 bg-white dark:bg-white/5 text-dark dark:text-white font-bold rounded-2xl border-2 border-gray-100 dark:border-white/5 hover:border-primary transition-all flex items-center gap-2"
          >
            <ChevronLeft size={20} /> Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
