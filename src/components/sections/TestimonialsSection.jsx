import React from 'react';
import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../../data/mockData';
import SectionTitle from '../common/SectionTitle';

const TestimonialsSection = () => {
  return (
    <section className="py-24 bg-surface dark:bg-dark-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionTitle 
          centered 
          subtitle="Student Success Stories" 
          title="What Our Students Say About KMD Academy" 
        />

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-white dark:bg-dark p-10 rounded-[2.5rem] border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-xl transition-all relative group"
            >
              <div className="absolute top-10 right-10 text-primary/10 group-hover:text-primary/20 transition-colors">
                <Quote size={64} fill="currentColor" />
              </div>
              
              <div className="flex gap-1 text-orange-500 mb-6">
                {[1, 2, 3, 4, 5].map(s => <Star key={s} size={16} fill="currentColor" />)}
              </div>
              
              <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed italic relative z-10">
                "{t.content}"
              </p>
              
              <div className="flex items-center gap-4 relative z-10">
                <img src={t.avatar} className="w-14 h-14 rounded-2xl border-4 border-surface dark:border-white/5 shadow-lg" alt={t.name} />
                <div>
                  <h4 className="font-bold text-dark dark:text-white">{t.name}</h4>
                  <p className="text-xs text-gray-500 font-medium">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
