import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Star, Users, Play, ChevronRight } from 'lucide-react';
import { COURSES } from '../../data/mockData';
import SectionTitle from '../common/SectionTitle';
import Button from '../common/Button';
import Badge from '../common/Badge';

const CoursesSection = () => {
  return (
    <section className="py-24 bg-surface dark:bg-dark-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <SectionTitle 
            className="mb-0"
            subtitle="Featured Freshman Courses" 
            title="Start Your Academic Journey Today" 
          />
          <Link to="/courses">
            <Button variant="outline" className="flex items-center gap-2">
              View All Courses <ChevronRight size={18} />
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {COURSES.slice(0, 3).map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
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
                <div className="absolute inset-0 bg-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-primary shadow-2xl scale-0 group-hover:scale-100 transition-transform duration-500">
                    <Play size={24} fill="currentColor" />
                  </div>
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
                
                <div className="flex items-center gap-3 mb-8">
                  <img src={`https://i.pravatar.cc/100?u=${course.instructor}`} className="w-8 h-8 rounded-full" alt="Instructor" />
                  <span className="text-sm text-gray-500 font-medium">{course.instructor}</span>
                </div>
                
                <div className="flex items-center justify-between pt-6 border-t border-gray-100 dark:border-white/5">
                  <div className="flex items-center gap-2 text-gray-400 text-sm font-bold">
                    <Play size={16} />
                    {course.lessons} Lessons
                  </div>
                  <Link to="/courses">
                    <button className="text-primary font-bold text-sm hover:underline flex items-center gap-1">
                      View Course <ChevronRight size={16} />
                    </button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;
