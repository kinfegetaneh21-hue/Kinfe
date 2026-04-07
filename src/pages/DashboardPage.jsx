import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, BookOpen, Clock, FileCheck, 
  FileText, Trophy, Box, Calendar, 
  Brain, MessageSquare, Settings, LogOut,
  X, ChevronRight, Play, Search, Bell, Moon, Sun,
  Award, Sparkles, Plus
} from 'lucide-react';
import Sidebar from '../components/dashboard/Sidebar';
import Topbar from '../components/dashboard/Topbar';
import DashboardCard from '../components/dashboard/DashboardCard';
import TaskItem from '../components/dashboard/TaskItem';
import MiniLesson from '../components/dashboard/MiniLesson';
import { COURSES, TASKS, RESOURCES } from '../data/mockData';

const DashboardPage = ({ darkMode, toggleDarkMode }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-surface dark:bg-dark overflow-hidden">
      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden lg:ml-72">
        {/* Topbar */}
        <Topbar 
          onOpenSidebar={() => setIsSidebarOpen(true)} 
          darkMode={darkMode} 
          toggleDarkMode={toggleDarkMode} 
        />

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="max-w-6xl mx-auto space-y-8">
            {/* Welcome Banner */}
            <section className="bg-primary rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl shadow-primary/20">
              <div className="relative z-10 max-w-lg">
                <h2 className="text-3xl font-bold mb-2">Welcome back, Kinfe! 👋</h2>
                <p className="text-white/80 text-lg mb-8 leading-relaxed">
                  You've completed 65% of your weekly goal. Keep it up and finish your Differential Equations module today!
                </p>
                <div className="flex flex-wrap gap-4">
                  <button className="bg-white text-primary px-8 py-3 rounded-2xl font-bold hover:bg-gray-100 transition-all shadow-lg">
                    View Progress
                  </button>
                  <button className="bg-white/10 text-white border border-white/20 px-8 py-3 rounded-2xl font-bold hover:bg-white/20 transition-all">
                    Continue Learning
                  </button>
                </div>
              </div>
              <div className="absolute top-0 right-0 h-full w-1/3 bg-white/10 -skew-x-12 translate-x-12"></div>
              <Brain className="absolute bottom-4 right-8 text-white/20 w-48 h-48" />
            </section>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <DashboardCard 
                icon={<BookOpen size={24} />} 
                label="Active Courses" 
                value="4" 
                change="+1" 
                color="primary" 
              />
              <DashboardCard 
                icon={<Clock size={24} />} 
                label="Study Time" 
                value="12.5h" 
                change="+2.4h" 
                color="secondary" 
              />
              <DashboardCard 
                icon={<Trophy size={24} />} 
                label="Quiz Score" 
                value="88%" 
                change="+5%" 
                color="accent" 
              />
              <DashboardCard 
                icon={<FileText size={24} />} 
                label="Notes Read" 
                value="12" 
                change="+3" 
                color="orange" 
              />
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left Column: Main Content */}
              <div className="lg:col-span-2 space-y-8">
                {/* Continue Learning */}
                <section>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-dark dark:text-white">Continue Learning</h3>
                    <button className="text-primary font-bold text-sm hover:underline">View All</button>
                  </div>
                  <div className="space-y-4">
                    {COURSES.slice(1, 3).map(course => (
                      <MiniLesson key={course.id} course={course} />
                    ))}
                  </div>
                </section>

                {/* My Progress */}
                <section className="bg-white dark:bg-dark p-8 rounded-[2.5rem] border border-gray-100 dark:border-white/5 shadow-sm">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-xl font-bold text-dark dark:text-white">Academic Progress</h3>
                    <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                      <span>Weekly</span>
                      <ChevronRight size={14} />
                    </div>
                  </div>
                  <div className="space-y-6">
                    {COURSES.slice(0, 4).map(course => (
                      <div key={course.id} className="space-y-2">
                        <div className="flex justify-between items-center text-sm">
                          <span className="font-bold text-dark dark:text-white">{course.title}</span>
                          <span className="text-gray-500 font-medium">{course.progress}%</span>
                        </div>
                        <div className="w-full bg-surface dark:bg-white/5 h-2 rounded-full overflow-hidden">
                          <div className="bg-primary h-full rounded-full transition-all duration-1000" style={{ width: `${course.progress}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              {/* Right Column: Sidebar Widgets */}
              <div className="space-y-8">
                {/* Upcoming Tasks */}
                <section className="bg-white dark:bg-dark p-8 rounded-[2.5rem] border border-gray-100 dark:border-white/5 shadow-sm">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-lg font-bold text-dark dark:text-white flex items-center gap-2">
                      <Calendar className="text-primary" size={20} />
                      Upcoming Tasks
                    </h3>
                    <button className="p-2 bg-surface dark:bg-white/5 rounded-xl text-primary hover:bg-primary hover:text-white transition-all">
                      <Plus size={16} />
                    </button>
                  </div>
                  <div className="space-y-4">
                    {TASKS.map(task => (
                      <TaskItem key={task.id} task={task} />
                    ))}
                  </div>
                  <button className="w-full mt-8 py-4 border-2 border-gray-100 dark:border-white/5 rounded-2xl text-sm font-bold text-gray-500 hover:bg-surface dark:hover:bg-white/5 transition-all">
                    View Full Calendar
                  </button>
                </section>

                {/* AI Tutor Widget */}
                <section className="bg-dark p-8 rounded-[2.5rem] text-white relative overflow-hidden group">
                  <div className="relative z-10">
                    <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-primary/40">
                      <Brain size={28} />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Need Help? Ask AI</h3>
                    <p className="text-white/60 text-sm mb-8 leading-relaxed">
                      Get instant explanations for any freshman university topic.
                    </p>
                    <button className="w-full bg-white text-dark py-4 rounded-2xl font-bold text-sm hover:bg-gray-100 transition-all flex items-center justify-center gap-2">
                      <Sparkles size={16} className="text-primary" /> Start AI Chat
                    </button>
                  </div>
                  <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/20 rounded-full blur-2xl group-hover:bg-primary/30 transition-all"></div>
                </section>

                {/* Recent Resources */}
                <section className="bg-white dark:bg-dark p-8 rounded-[2.5rem] border border-gray-100 dark:border-white/5 shadow-sm">
                  <h3 className="text-lg font-bold text-dark dark:text-white mb-8">Recent Resources</h3>
                  <div className="space-y-4">
                    {RESOURCES.map(res => (
                      <div key={res.id} className="flex items-center justify-between p-4 rounded-2xl bg-surface dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 transition-all cursor-pointer">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-white dark:bg-dark rounded-xl flex items-center justify-center text-primary shadow-sm">
                            <FileText size={18} />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-dark dark:text-white truncate max-w-[120px]">{res.title}</div>
                            <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{res.type} • {res.size}</div>
                          </div>
                        </div>
                        <button className="p-2 text-gray-400 hover:text-primary transition-colors">
                          <Box size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
