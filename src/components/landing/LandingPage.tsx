import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Video, FileText, Brain, Users, Award, ChevronRight } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen">
      {/* Announcement Bar */}
      <div className="bg-primary text-white py-2 text-center text-sm font-medium">
        <p>🚀 Freshman Courses Now Available! Join 5,000+ students learning smarter.</p>
      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 glass-effect border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl">K</div>
            <span className="text-xl font-bold tracking-tight">KMD <span className="text-primary">Academy</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 font-medium text-gray-600">
            <a href="#" className="hover:text-primary transition-colors">Home</a>
            <a href="#" className="hover:text-primary transition-colors">Courses</a>
            <a href="#" className="hover:text-primary transition-colors">Resources</a>
            <a href="#" className="hover:text-primary transition-colors">About</a>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-gray-600 font-medium hover:text-primary">Login</button>
            <button 
              onClick={onStart}
              className="bg-primary text-white px-6 py-2.5 rounded-full font-semibold hover:bg-primary-dark transition-all shadow-md hover:shadow-lg"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl lg:text-6xl font-extrabold text-dark leading-tight mb-6">
              Learn Smarter with <span className="text-primary">KMD Student Academy</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Video Lessons, Notes, Quizzes, AI Support, and Student Dashboard — all in one place. Designed for the modern engineering student.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={onStart}
                className="bg-primary text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-primary-dark transition-all shadow-xl flex items-center gap-2"
              >
                Start Learning Now <ChevronRight size={20} />
              </button>
              <button className="bg-white text-dark border-2 border-gray-200 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-50 transition-all">
                Explore Courses
              </button>
            </div>
            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <img 
                    key={i}
                    src={`https://i.pravatar.cc/100?u=${i}`} 
                    className="w-12 h-12 rounded-full border-4 border-white"
                    alt="Student"
                  />
                ))}
              </div>
              <p className="text-sm text-gray-500 font-medium">
                Joined by <span className="text-dark font-bold">5,000+</span> ambitious students
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 bg-white rounded-3xl shadow-2xl border border-gray-100 p-4">
              <img 
                src="https://picsum.photos/seed/dashboard/1200/800" 
                className="rounded-2xl w-full"
                alt="Dashboard Preview"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-secondary/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-primary/20 rounded-full blur-3xl"></div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-dark py-16 text-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-primary mb-2">5,000+</div>
            <div className="text-gray-400 font-medium">Active Students</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary mb-2">100+</div>
            <div className="text-gray-400 font-medium">Video Lessons</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary mb-2">500+</div>
            <div className="text-gray-400 font-medium">Study Notes</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary mb-2">20+</div>
            <div className="text-gray-400 font-medium">Academic Topics</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose KMD Academy?</h2>
            <p className="text-gray-600 text-lg">We provide everything you need to excel in your academic journey, from structured content to AI-powered assistance.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <BookOpen className="text-primary" />, title: "Structured Courses", desc: "Step-by-step curriculum designed by top instructors." },
              { icon: <FileText className="text-secondary" />, title: "Downloadable Notes", desc: "High-quality PDF notes for every single lesson." },
              { icon: <Award className="text-accent" />, title: "Exam Preparation", desc: "Practice with real past exams and mock tests." },
              { icon: <Brain className="text-purple-500" />, title: "AI Study Help", desc: "Get instant explanations for complex topics 24/7." },
              { icon: <Video className="text-red-500" />, title: "Recorded Lessons", desc: "Watch and re-watch lessons at your own pace." },
              { icon: <Users className="text-blue-400" />, title: "Student Community", desc: "Join thousands of peers in collaborative learning." }
            ].map((f, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="p-8 rounded-3xl border border-gray-100 bg-surface card-shadow"
              >
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6">
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-gray-600 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto bg-primary rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Start Learning?</h2>
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
              Join thousands of students who are already transforming their education with KMD Student Academy.
            </p>
            <button 
              onClick={onStart}
              className="bg-white text-primary px-10 py-4 rounded-2xl font-bold text-xl hover:bg-gray-100 transition-all shadow-xl"
            >
              Open Student Dashboard
            </button>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-32 -mb-32 blur-3xl"></div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark py-20 text-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl">K</div>
              <span className="text-2xl font-bold tracking-tight">KMD <span className="text-primary">Academy</span></span>
            </div>
            <p className="text-gray-400 max-w-sm leading-relaxed">
              Empowering the next generation of engineers and professionals through high-quality, accessible online education.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Courses</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Resources</a></li>
              <li><a href="#" className="hover:text-white transition-colors">AI Tutor</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Connect</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Telegram</a></li>
              <li><a href="#" className="hover:text-white transition-colors">YouTube</a></li>
              <li><a href="#" className="hover:text-white transition-colors">TikTok</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Facebook</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-12 mt-12 border-t border-white/10 text-center text-gray-500">
          <p>© 2026 KMD Student Academy. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};
