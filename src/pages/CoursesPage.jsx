import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, Star, Users, Play, ChevronRight, BookOpen } from 'lucide-react';
import { COURSES } from '../data/mockData';
import SectionTitle from '../components/common/SectionTitle';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';

const CoursesPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Mathematics', 'Science', 'Language', 'Social Science', 'Technology'];

  const filteredCourses = COURSES.filter(course => {
    const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-24 pb-32 bg-surface dark:bg-dark">
      <div className="max-w-7xl mx-auto px-6">
        {/* Page Hero */}
        <div className="bg-primary rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden mb-16 shadow-2xl shadow-primary/20">
          <div className="relative z-10 max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
              Explore Our <span className="text-white/80">Freshman Courses</span>
            </h1>
            <p className="text-xl text-white/80 mb-10 leading-relaxed">
              Find the best study materials and tutorials for your first year of university. All courses are designed by expert educators.
            </p>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center"><BookOpen size={20} /></div>
                <span className="font-bold text-sm">100+ Lessons</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center"><Users size={20} /></div>
                <span className="font-bold text-sm">15k+ Students</span>
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mb-32"></div>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8 mb-12">
          <div className="relative w-full lg:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search courses..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-6 py-4 bg-white dark:bg-dark-surface border border-gray-100 dark:border-white/5 rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all text-dark dark:text-white font-medium shadow-sm"
            />
          </div>
          <div className="flex items-center gap-3 overflow-x-auto pb-2 w-full lg:w-auto no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-3 rounded-xl font-bold text-sm transition-all whitespace-nowrap ${
                  activeCategory === cat 
                    ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                    : 'bg-white dark:bg-white/5 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-dark rounded-[2.5rem] border border-gray-100 dark:border-white/5 overflow-hidden shadow-sm hover:shadow-2xl transition-all group"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={course.image} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  alt={course.title}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6 flex gap-2">
                  <Badge variant={course.price === 'Free' ? 'accent' : 'primary'}>{course.price}</Badge>
                  <Badge variant="dark">{course.category}</Badge>
                </div>
              </div>
              
              <div className="p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1 text-orange-500">
                    <Star size={16} fill="currentColor" />
                    <span className="text-sm font-bold">{course.rating}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-400">
                    <Users size={16} />
                    <span className="text-sm font-medium">{course.students} Students</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-dark dark:text-white mb-4 group-hover:text-primary transition-colors line-clamp-1">
                  {course.title}
                </h3>
                
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-8 line-clamp-2">
                  {course.description}
                </p>
                
                <div className="flex items-center justify-between pt-6 border-t border-gray-100 dark:border-white/5">
                  <div className="flex items-center gap-2 text-gray-400 text-sm font-bold">
                    <Play size={16} />
                    {course.lessons} Lessons
                  </div>
                  <Button variant="ghost" size="sm" className="text-primary font-bold flex items-center gap-1">
                    View Course <ChevronRight size={16} />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredCourses.length === 0 && (
          <div className="text-center py-32 bg-white dark:bg-dark rounded-[3rem] border border-dashed border-gray-200 dark:border-white/10">
            <div className="w-20 h-20 bg-surface dark:bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
              <Search size={32} />
            </div>
            <h3 className="text-2xl font-bold text-dark dark:text-white mb-2">No courses found</h3>
            <p className="text-gray-500">Try adjusting your search or filter to find what you're looking for.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CoursesPage;
