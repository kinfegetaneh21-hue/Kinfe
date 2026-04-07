import React from 'react';
import { motion } from 'motion/react';

const SectionTitle = ({ title, subtitle, centered = false, className = '' }) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center mx-auto max-w-3xl' : ''} ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-primary font-bold uppercase tracking-widest text-sm mb-3 block">
          {subtitle}
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-dark dark:text-white leading-tight">
          {title}
        </h2>
      </motion.div>
    </div>
  );
};

export default SectionTitle;
