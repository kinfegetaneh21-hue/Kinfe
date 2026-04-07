import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Play, ChevronRight, Sparkles, Award, Users } from 'lucide-react';
import Button from '../common/Button';

const HeroSection = () => {
  return (
    <section className="relative pt-12 pb-24 lg:pt-24 lg:pb-32 overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl -mr-64 -mt-64"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-3xl -ml-64 -mb-64"></div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-bold text-xs uppercase tracking-widest mb-8">
            <Sparkles size={14} />
            <span>Smart Learning for Freshman Students</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold text-dark dark:text-white leading-tight mb-8">
            Master Your <span className="text-primary">Freshman Year</span> with KMD Academy
          </h1>
          
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 leading-relaxed max-w-xl">
            Video lessons, high-quality notes, AI study support, and a personalized dashboard — all designed to help you excel in your first year of university.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-12">
            <Link to="/signup">
              <Button size="lg" className="px-10">Start Learning Now</Button>
            </Link>
            <Link to="/courses">
              <Button variant="outline" size="lg" className="px-10 flex items-center gap-2">
                Explore Courses <ChevronRight size={20} />
              </Button>
            </Link>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map(i => (
                <img 
                  key={i}
                  src={`https://i.pravatar.cc/100?u=${i}`} 
                  className="w-12 h-12 rounded-full border-4 border-white dark:border-dark shadow-lg"
                  alt="Student"
                />
              ))}
            </div>
            <div className="text-sm">
              <p className="text-dark dark:text-white font-bold">15,000+ Students</p>
              <p className="text-gray-500">Joined the academy this year</p>
            </div>
          </div>
        </motion.div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 bg-white dark:bg-dark-surface rounded-[3rem] p-4 shadow-2xl border border-gray-100 dark:border-white/5">
            <img 
              src="https://picsum.photos/seed/edtech/1200/800" 
              className="rounded-[2.5rem] w-full shadow-inner"
              alt="KMD Academy Dashboard"
              referrerPolicy="no-referrer"
            />
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-8 -right-8 bg-white dark:bg-dark-surface p-6 rounded-3xl shadow-xl border border-gray-100 dark:border-white/5 flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-accent rounded-2xl flex items-center justify-center text-white">
                <Award size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Success Rate</p>
                <p className="text-xl font-extrabold text-dark dark:text-white">98.5%</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-8 -left-8 bg-white dark:bg-dark-surface p-6 rounded-3xl shadow-xl border border-gray-100 dark:border-white/5 flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center text-white">
                <Users size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Active Tutors</p>
                <p className="text-xl font-extrabold text-dark dark:text-white">50+ Experts</p>
              </div>
            </motion.div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border-2 border-primary/10 rounded-full -z-10"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border-2 border-secondary/5 rounded-full -z-10"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
