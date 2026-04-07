import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ChevronRight, Sparkles } from 'lucide-react';
import Button from '../common/Button';

const CTASection = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto bg-primary rounded-[3rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl shadow-primary/40">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -ml-48 -mb-48"></div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-white font-bold text-xs uppercase tracking-widest mb-8">
            <Sparkles size={14} />
            <span>Ready to Excel?</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight max-w-4xl mx-auto">
            Join Thousands of Students Already Learning Smarter
          </h2>
          
          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            Start your journey today and get access to the best freshman university resources in Ethiopia.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/signup">
              <Button size="lg" variant="secondary" className="px-12 bg-white text-primary hover:bg-gray-100 shadow-none">
                Get Started for Free
              </Button>
            </Link>
            <Link to="/courses">
              <Button size="lg" variant="outline" className="px-12 border-white/20 text-white hover:bg-white/10 hover:border-white">
                Explore Courses
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
