import React from 'react';
import { motion } from 'motion/react';
import { FileText, Download, Search, Filter, ChevronRight, BookOpen, Clock, Box } from 'lucide-react';
import { RESOURCES } from '../data/mockData';
import SectionTitle from '../components/common/SectionTitle';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';

const ResourcesPage = () => {
  return (
    <div className="pt-24 pb-32 bg-surface dark:bg-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <SectionTitle 
            centered 
            subtitle="Academic Resources" 
            title="High-Quality Study Materials for Every Freshman Course" 
          />
          <p className="text-lg text-gray-500 dark:text-gray-400">
            Download PDF notes, formula sheets, lab manuals, and past exams to boost your study efficiency.
          </p>
        </div>

        {/* Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {[
            { icon: <BookOpen className="text-primary" />, title: "PDF Notes", count: "1,200+ Files" },
            { icon: <Clock className="text-secondary" />, title: "Past Exams", count: "500+ Papers" },
            { icon: <Box className="text-accent" />, title: "Lab Manuals", count: "150+ Guides" },
            { icon: <FileText className="text-orange-500" />, title: "Formula Sheets", count: "80+ Sheets" }
          ].map((cat, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-dark p-8 rounded-[2.5rem] border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-xl transition-all text-center"
            >
              <div className="w-16 h-16 bg-surface dark:bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
                {cat.icon}
              </div>
              <h4 className="text-xl font-bold text-dark dark:text-white mb-2">{cat.title}</h4>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{cat.count}</p>
            </motion.div>
          ))}
        </div>

        {/* Resource List */}
        <div className="bg-white dark:bg-dark rounded-[3rem] border border-gray-100 dark:border-white/5 shadow-sm overflow-hidden">
          <div className="p-8 border-b border-gray-100 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <h3 className="text-2xl font-bold text-dark dark:text-white">Recent Uploads</h3>
            <div className="relative w-full md:max-w-xs">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search resources..." 
                className="w-full pl-12 pr-6 py-3 bg-surface dark:bg-white/5 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all text-sm font-medium"
              />
            </div>
          </div>
          
          <div className="divide-y divide-gray-50 dark:divide-white/5">
            {[...RESOURCES, ...RESOURCES].map((res, i) => (
              <div key={i} className="p-8 flex flex-col md:flex-row items-center justify-between gap-6 hover:bg-surface dark:hover:bg-white/5 transition-colors group">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0 group-hover:scale-110 transition-transform">
                    <FileText size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-dark dark:text-white mb-1 group-hover:text-primary transition-colors">{res.title}</h4>
                    <div className="flex items-center gap-4 text-xs font-bold text-gray-400 uppercase tracking-widest">
                      <span className="flex items-center gap-1"><Box size={12} /> {res.type}</span>
                      <span className="flex items-center gap-1"><Clock size={12} /> {res.size}</span>
                      <span className="text-accent">Free</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4 w-full md:w-auto">
                  <Button variant="outline" size="sm" className="flex-1 md:flex-none flex items-center gap-2">
                    <Download size={16} /> Download
                  </Button>
                  <Button variant="ghost" size="sm" className="flex-1 md:flex-none">Preview</Button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="p-8 bg-gray-50 dark:bg-white/5 text-center">
            <button className="text-primary font-bold hover:underline flex items-center gap-2 mx-auto">
              Load More Resources <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResourcesPage;
