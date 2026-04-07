import React from 'react';
import { motion } from 'motion/react';
import HeroSection from '../components/sections/HeroSection';
import StatsSection from '../components/sections/StatsSection';
import FeaturesSection from '../components/sections/FeaturesSection';
import CoursesSection from '../components/sections/CoursesSection';
import DashboardPreview from '../components/sections/DashboardPreview';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import FAQSection from '../components/sections/FAQSection';
import CTASection from '../components/sections/CTASection';
import NewsletterSection from '../components/sections/NewsletterSection';
import { Sparkles } from 'lucide-react';

const HomePage = () => {
  return (
    <div className="overflow-hidden">
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <CoursesSection />
      <DashboardPreview />
      <TestimonialsSection />
      <FAQSection />
      <NewsletterSection />
      <CTASection />

      {/* Floating AI Assistant Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-8 right-8 w-16 h-16 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center z-50 group overflow-hidden"
      >
        <Sparkles size={28} />
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        <div className="absolute right-full mr-4 bg-dark text-white px-4 py-2 rounded-xl text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl">
          Ask AI Tutor
        </div>
      </motion.button>
    </div>
  );
};

export default HomePage;
