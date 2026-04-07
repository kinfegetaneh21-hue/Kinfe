import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Video, FileText, Brain, Users, Award, Smartphone, Clock } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';

const FeaturesSection = () => {
  const features = [
    { icon: <BookOpen className="text-primary" />, title: "Structured Courses", desc: "Step-by-step curriculum designed specifically for Ethiopian freshman university students." },
    { icon: <Video className="text-secondary" />, title: "Video Tutorials", desc: "High-quality recorded lessons that explain complex concepts in simple terms." },
    { icon: <FileText className="text-accent" />, title: "Downloadable Notes", desc: "Comprehensive PDF notes for every single lesson, accessible anytime, anywhere." },
    { icon: <Brain className="text-purple-500" />, title: "AI Study Assistant", desc: "Get instant explanations and answers to your academic questions 24/7." },
    { icon: <Award className="text-orange-500" />, title: "Exam Preparation", desc: "Practice with mock exams and real past questions from top universities." },
    { icon: <Smartphone className="text-blue-400" />, title: "Mobile Friendly", desc: "Study on the go with our fully responsive platform, optimized for all devices." },
    { icon: <Clock className="text-red-400" />, title: "Self-Paced Learning", desc: "No deadlines, no pressure. Learn at your own pace and revisit lessons whenever you need." },
    { icon: <Users className="text-indigo-400" />, title: "Student Community", desc: "Join thousands of peers in collaborative learning and discussion forums." }
  ];

  return (
    <section className="py-24 bg-white dark:bg-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle 
          centered 
          subtitle="Why Choose KMD Academy?" 
          title="Everything You Need to Excel in Your Freshman Year" 
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-[2.5rem] bg-surface dark:bg-white/5 border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="w-16 h-16 bg-white dark:bg-dark rounded-2xl flex items-center justify-center shadow-lg mb-8 group-hover:scale-110 transition-transform">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold text-dark dark:text-white mb-4">{f.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
