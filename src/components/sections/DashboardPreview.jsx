import React from 'react';
import { motion } from 'motion/react';
import { LayoutDashboard, BookOpen, Brain, Clock, ChevronRight, Award, Bell, Search } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';
import Button from '../common/Button';

const DashboardPreview = () => {
  return (
    <section className="py-24 bg-white dark:bg-dark overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <SectionTitle 
              subtitle="Personalized Learning Experience" 
              title="A Dashboard Built for Your Academic Success" 
            />
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-10 leading-relaxed">
              Our advanced student portal keeps you organized, tracks your progress, and gives you instant access to all your study materials in one place.
            </p>
            
            <div className="space-y-8 mb-12">
              {[
                { icon: <LayoutDashboard className="text-primary" />, title: "Progress Tracking", desc: "Visualize your learning journey with detailed analytics and completion bars." },
                { icon: <Brain className="text-secondary" />, title: "AI Study Assistant", desc: "Get help with complex freshman topics directly from your dashboard." },
                { icon: <Clock className="text-accent" />, title: "Smart Schedule", desc: "Never miss a class or assignment deadline with our integrated calendar." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="w-14 h-14 bg-surface dark:bg-white/5 rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-dark dark:text-white mb-2">{item.title}</h4>
                    <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <Button size="lg" className="px-10">Try Student Dashboard</Button>
          </motion.div>

          {/* Visual Preview */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-surface dark:bg-white/5 rounded-[3rem] p-8 shadow-2xl border border-gray-100 dark:border-white/5 relative overflow-hidden">
              {/* Mock Dashboard UI */}
              <div className="bg-white dark:bg-dark rounded-3xl shadow-xl overflow-hidden border border-gray-100 dark:border-white/5">
                <div className="h-16 border-b border-gray-100 dark:border-white/5 flex items-center justify-between px-6 bg-gray-50 dark:bg-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary rounded-lg"></div>
                    <div className="w-24 h-3 bg-gray-200 dark:bg-white/10 rounded-full"></div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Search size={16} className="text-gray-400" />
                    <Bell size={16} className="text-gray-400" />
                    <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-white/10"></div>
                  </div>
                </div>
                <div className="p-8 space-y-8">
                  <div className="bg-primary/10 p-6 rounded-2xl flex justify-between items-center">
                    <div>
                      <div className="text-primary font-bold text-lg mb-1">Welcome back, Kinfe! 👋</div>
                      <div className="text-xs text-primary/60 font-medium">You've completed 65% of your weekly goal.</div>
                    </div>
                    <Award className="text-primary" size={32} />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-surface dark:bg-white/5 p-6 rounded-2xl space-y-4">
                      <div className="flex justify-between items-center">
                        <BookOpen size={20} className="text-secondary" />
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Active Course</span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
                        <div className="bg-secondary h-full w-3/4"></div>
                      </div>
                      <div className="text-sm font-bold text-dark dark:text-white">Mathematics I</div>
                    </div>
                    <div className="bg-surface dark:bg-white/5 p-6 rounded-2xl space-y-4">
                      <div className="flex justify-between items-center">
                        <Clock size={20} className="text-accent" />
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Study Time</span>
                      </div>
                      <div className="text-2xl font-extrabold text-dark dark:text-white">12.5h</div>
                      <div className="text-[10px] text-accent font-bold uppercase tracking-widest">+2.4h this week</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <motion.div 
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-12 -right-12 bg-white dark:bg-dark-surface p-4 rounded-2xl shadow-xl border border-gray-100 dark:border-white/5 flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center text-white"><Award size={20} /></div>
                <div className="text-xs font-bold">New Badge Earned!</div>
              </motion.div>
            </div>
            
            {/* Decorative Blobs */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -z-10"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;
