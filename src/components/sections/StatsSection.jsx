import React from 'react';
import { motion } from 'motion/react';
import { STATS } from '../../data/mockData';

const StatsSection = () => {
  return (
    <section className="bg-dark dark:bg-dark-surface py-20 relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-px h-full bg-white/20"></div>
        <div className="absolute top-0 left-2/4 w-px h-full bg-white/20"></div>
        <div className="absolute top-0 left-3/4 w-px h-full bg-white/20"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center relative z-10">
        {STATS.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
          >
            <div className="text-4xl md:text-5xl font-extrabold text-primary mb-3">{stat.value}</div>
            <div className="text-gray-400 font-bold uppercase tracking-widest text-xs">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;
