import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, ChevronRight } from 'lucide-react';
import { FAQS } from '../../data/mockData';
import SectionTitle from '../common/SectionTitle';

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="py-24 bg-white dark:bg-dark overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <SectionTitle 
          centered 
          subtitle="Frequently Asked Questions" 
          title="Common Questions About KMD Academy" 
        />

        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="rounded-3xl border border-gray-100 dark:border-white/5 overflow-hidden"
            >
              <button
                onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                className={`w-full flex items-center justify-between p-6 text-left transition-all ${
                  activeIndex === i ? 'bg-primary text-white' : 'bg-surface dark:bg-white/5 text-dark dark:text-white hover:bg-gray-100 dark:hover:bg-white/10'
                }`}
              >
                <span className="font-bold text-lg">{faq.question}</span>
                {activeIndex === i ? <Minus size={20} /> : <Plus size={20} />}
              </button>
              
              <AnimatePresence>
                {activeIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white dark:bg-dark p-6 text-gray-600 dark:text-gray-400 leading-relaxed border-t border-gray-100 dark:border-white/5"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
