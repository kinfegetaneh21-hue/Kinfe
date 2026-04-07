import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, BookOpen, Clock, FileCheck, 
  Trophy, FileText, PlayCircle, Calendar, 
  Award, MessageSquare, Brain, Settings, 
  LogOut, Search, Bell, Moon, Sun, ChevronRight,
  Play, Sparkles
} from 'lucide-react';
import { COURSES } from '../../constants';
import { AITutor } from '../ai/AITutor';
import { AdminDashboard } from './AdminDashboard';

interface DashboardProps {
  onLogout: () => void;
}

export const StudentDashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isAITutorOpen, setIsAITutorOpen] = useState(false);

  const sidebarItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { icon: <BookOpen size={20} />, label: 'My Courses' },
    { icon: <Clock size={20} />, label: 'Continue Learning' },
    { icon: <FileCheck size={20} />, label: 'Assignments' },
    { icon: <Trophy size={20} />, label: 'Quiz & Exams' },
    { icon: <FileText size={20} />, label: 'Notes / PDFs' },
    { icon: <PlayCircle size={20} />, label: 'Video Library' },
    { icon: <Calendar size={20} />, label: 'Live Classes' },
    { icon: <Brain size={20} />, label: 'AI Tutor' },
    { icon: <Settings size={20} />, label: 'Admin Panel' },
  ];

  return (
    <div className="flex h-screen bg-surface overflow-hidden">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="bg-dark text-white flex flex-col transition-all duration-300 z-50"
      >
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shrink-0">K</div>
          {isSidebarOpen && <span className="text-xl font-bold tracking-tight">KMD Academy</span>}
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {sidebarItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setActiveTab(item.label)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
                activeTab === item.label 
                  ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className="shrink-0">{item.icon}</span>
              {isSidebarOpen && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <button className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-all">
            <Settings size={20} />
            {isSidebarOpen && <span className="font-medium">Settings</span>}
          </button>
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all"
          >
            <LogOut size={20} />
            {isSidebarOpen && <span className="font-medium">Logout</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Search courses, notes, or topics..." 
                className="w-full pl-10 pr-4 py-2.5 bg-surface border-none rounded-xl focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button className="p-2.5 text-gray-500 hover:bg-surface rounded-xl transition-all relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <button className="p-2.5 text-gray-500 hover:bg-surface rounded-xl transition-all">
              <Moon size={20} />
            </button>
            <div className="h-8 w-px bg-gray-100"></div>
            <div className="flex items-center gap-3 cursor-pointer hover:bg-surface p-1.5 rounded-xl transition-all">
              <div className="text-right hidden sm:block">
                <div className="text-sm font-bold text-dark">Kinfe Getaneh</div>
                <div className="text-xs text-gray-500">Engineering Student</div>
              </div>
              <img src="https://i.pravatar.cc/150?u=kinfe" className="w-10 h-10 rounded-xl border border-gray-100" alt="Profile" />
            </div>
          </div>
        </header>

        {/* Dashboard Scrollable Area */}
        <div className="flex-1 overflow-y-auto">
          {activeTab === 'Admin Panel' ? (
            <AdminDashboard />
          ) : (
            <div className="p-8">
              <div className="max-w-6xl mx-auto space-y-8">
                {/* Welcome Banner */}
                <section className="bg-primary rounded-[2rem] p-8 text-white relative overflow-hidden shadow-xl shadow-primary/20">
                  <div className="relative z-10 max-w-lg">
                    <h2 className="text-3xl font-bold mb-2">Welcome back, Kinfe! 👋</h2>
                    <p className="text-white/80 text-lg mb-6">
                      You've completed 65% of your weekly goal. Keep it up and finish your Differential Equations module today!
                    </p>
                    <button className="bg-white text-primary px-6 py-2.5 rounded-xl font-bold hover:bg-gray-100 transition-all shadow-lg">
                      View Progress
                    </button>
                  </div>
                  <div className="absolute top-0 right-0 h-full w-1/3 bg-white/10 -skew-x-12 translate-x-12"></div>
                  <Brain className="absolute bottom-4 right-8 text-white/20 w-32 h-32" />
                </section>

                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Left Column: Main Content */}
                  <div className="lg:col-span-2 space-y-8">
                    {/* Continue Learning */}
                    <section>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold text-dark">Continue Learning</h3>
                        <button className="text-primary font-semibold text-sm hover:underline">View All</button>
                      </div>
                      <div className="bg-white p-6 rounded-3xl border border-gray-100 card-shadow flex items-center gap-6">
                        <div className="w-24 h-24 bg-surface rounded-2xl flex items-center justify-center shrink-0 relative overflow-hidden group">
                          <img src="https://picsum.photos/seed/math/200" className="absolute inset-0 w-full h-full object-cover opacity-50" alt="Course" />
                          <Play className="text-primary relative z-10 group-hover:scale-110 transition-transform" fill="currentColor" size={32} />
                        </div>
                        <div className="flex-1">
                          <div className="text-xs font-bold text-primary uppercase tracking-wider mb-1">Mathematics</div>
                          <h4 className="text-lg font-bold text-dark mb-2">Differential Equations: Module 4</h4>
                          <div className="w-full bg-surface h-2 rounded-full mb-2 overflow-hidden">
                            <div className="bg-primary h-full rounded-full" style={{ width: '85%' }}></div>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-500">85% Complete</span>
                            <span className="text-gray-400">12 mins left</span>
                          </div>
                        </div>
                        <button className="bg-primary text-white p-3 rounded-xl hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">
                          <ChevronRight size={24} />
                        </button>
                      </div>
                    </section>

                    {/* My Courses */}
                    <section>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold text-dark">My Enrolled Courses</h3>
                        <button className="text-primary font-semibold text-sm hover:underline">Explore More</button>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-6">
                        {COURSES.map(course => (
                          <div key={course.id} className="bg-white rounded-3xl border border-gray-100 overflow-hidden card-shadow card-hover">
                            <img src={course.image} className="w-full h-40 object-cover" alt={course.title} />
                            <div className="p-5">
                              <div className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">{course.category}</div>
                              <h4 className="font-bold text-dark mb-3 line-clamp-1">{course.title}</h4>
                              <div className="flex items-center gap-2 mb-4">
                                <img src={`https://i.pravatar.cc/100?u=${course.instructor}`} className="w-6 h-6 rounded-full" alt="Instructor" />
                                <span className="text-xs text-gray-500">{course.instructor}</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <div className="flex-1 mr-4">
                                  <div className="w-full bg-surface h-1.5 rounded-full overflow-hidden">
                                    <div className="bg-accent h-full rounded-full" style={{ width: `${course.progress}%` }}></div>
                                  </div>
                                </div>
                                <span className="text-xs font-bold text-dark">{course.progress}%</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>

                  {/* Right Column: Sidebar Widgets */}
                  <div className="space-y-8">
                    {/* Upcoming Tasks */}
                    <section className="bg-white p-6 rounded-[2rem] border border-gray-100 card-shadow">
                      <h3 className="text-lg font-bold text-dark mb-6 flex items-center gap-2">
                        <Calendar className="text-primary" size={20} />
                        Upcoming Tasks
                      </h3>
                      <div className="space-y-4">
                        {[
                          { title: 'Physics Assignment', date: 'Tomorrow, 10:00 AM', type: 'Assignment', color: 'bg-blue-500' },
                          { title: 'Calculus Quiz', date: 'Oct 15, 2:00 PM', type: 'Quiz', color: 'bg-orange-500' },
                          { title: 'Live Tutorial', date: 'Oct 16, 4:00 PM', type: 'Live', color: 'bg-accent' }
                        ].map((task, i) => (
                          <div key={i} className="flex gap-4 p-3 rounded-2xl hover:bg-surface transition-all cursor-pointer group">
                            <div className={`w-1 h-10 rounded-full ${task.color} shrink-0`}></div>
                            <div>
                              <h4 className="text-sm font-bold text-dark group-hover:text-primary transition-colors">{task.title}</h4>
                              <p className="text-xs text-gray-500">{task.date}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <button className="w-full mt-6 py-3 border-2 border-gray-100 rounded-2xl text-sm font-bold text-gray-500 hover:bg-surface transition-all">
                        View Full Calendar
                      </button>
                    </section>

                    {/* AI Tutor Widget */}
                    <section className="bg-dark p-6 rounded-[2rem] text-white relative overflow-hidden group">
                      <div className="relative z-10">
                        <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-primary/40">
                          <Brain size={24} />
                        </div>
                        <h3 className="text-lg font-bold mb-2">Need Help? Ask AI</h3>
                        <p className="text-white/60 text-sm mb-6">
                          Get instant explanations for any engineering or math problem.
                        </p>
                        <button 
                          onClick={() => setIsAITutorOpen(true)}
                          className="w-full bg-white text-dark py-3 rounded-2xl font-bold text-sm hover:bg-gray-100 transition-all"
                        >
                          Start AI Chat
                        </button>
                      </div>
                      <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl group-hover:bg-primary/30 transition-all"></div>
                    </section>

                    {/* Recent Resources */}
                    <section className="bg-white p-6 rounded-[2rem] border border-gray-100 card-shadow">
                      <h3 className="text-lg font-bold text-dark mb-6">Recent Resources</h3>
                      <div className="space-y-4">
                        {[
                          { name: 'Calculus_Formula_Sheet.pdf', size: '1.2 MB' },
                          { name: 'Physics_Lab_Manual.pdf', size: '4.5 MB' },
                          { name: 'Circuit_Diagrams.zip', size: '12.8 MB' }
                        ].map((file, i) => (
                          <div key={i} className="flex items-center justify-between p-3 rounded-2xl bg-surface hover:bg-gray-100 transition-all cursor-pointer">
                            <div className="flex items-center gap-3">
                              <FileText className="text-primary" size={18} />
                              <div className="text-xs font-bold text-dark truncate max-w-[120px]">{file.name}</div>
                            </div>
                            <span className="text-[10px] text-gray-400 font-medium">{file.size}</span>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* AI Tutor Toggle Button (Floating) */}
      {!isAITutorOpen && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          onClick={() => setIsAITutorOpen(true)}
          className="fixed bottom-8 right-8 w-16 h-16 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all z-40 group"
        >
          <Sparkles size={28} />
          <div className="absolute right-full mr-4 bg-dark text-white px-4 py-2 rounded-xl text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl">
            Ask AI Tutor
          </div>
        </motion.button>
      )}

      {/* AI Tutor Chat Window */}
      <AnimatePresence>
        {isAITutorOpen && (
          <AITutor onClose={() => setIsAITutorOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
};
