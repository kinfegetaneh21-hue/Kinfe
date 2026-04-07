import React from 'react';
import { motion } from 'motion/react';
import { Send, Mail } from 'lucide-react';
import Button from '../common/Button';

const NewsletterSection = () => {
  return (
    <section className="py-24 bg-surface dark:bg-dark-surface overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white dark:bg-dark p-12 md:p-20 rounded-[3rem] border border-gray-100 dark:border-white/5 shadow-sm flex flex-col lg:flex-row items-center gap-12 lg:gap-24 relative overflow-hidden">
          {/* Background Accents */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
          
          <div className="flex-1 relative z-10">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8">
              <Mail size={32} />
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-dark dark:text-white mb-6 leading-tight">
              Get the Latest Study Materials Directly in Your Inbox
            </h2>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed max-w-md">
              Subscribe to our newsletter and never miss an update on new freshman courses, notes, and academic tips.
            </p>
          </div>
          
          <div className="flex-1 w-full relative z-10">
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  className="w-full pl-6 pr-16 py-5 bg-surface dark:bg-white/5 border border-gray-100 dark:border-white/5 rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all text-dark dark:text-white font-medium"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 bg-primary text-white rounded-xl flex items-center justify-center hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">
                  <Send size={20} />
                </button>
              </div>
              <p className="text-xs text-gray-400 font-medium text-center lg:text-left">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
