import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Mail, Lock, User, ChevronRight, Facebook, Github, Chrome } from 'lucide-react';
import Button from '../components/common/Button';

const SignupPage = () => {
  return (
    <div className="min-h-screen flex bg-white dark:bg-dark">
      {/* Left: Visual */}
      <div className="hidden lg:flex flex-1 bg-secondary relative overflow-hidden p-12 items-center justify-center">
        <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-white/10 rounded-full blur-3xl -ml-96 -mt-96"></div>
        <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-white/10 rounded-full blur-3xl -mr-96 -mb-96"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center text-white max-w-lg"
        >
          <div className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center mx-auto mb-12 shadow-2xl">
            <User size={48} />
          </div>
          <h2 className="text-5xl font-extrabold mb-8 leading-tight">Create Your Free Student Account</h2>
          <p className="text-xl text-white/80 leading-relaxed">
            Unlock all freshman courses, downloadable notes, and AI-powered study tools in just a few clicks.
          </p>
          
          <div className="mt-16 space-y-4">
            {[
              "Access to all freshman courses",
              "Downloadable PDF notes & resources",
              "24/7 AI Study Assistant",
              "Personalized learning dashboard"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 text-left p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10">
                <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center shrink-0">
                  <ChevronRight size={14} className="text-white" />
                </div>
                <span className="font-bold text-sm">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right: Content */}
      <div className="flex-1 flex flex-col justify-center px-8 sm:px-12 lg:px-24 xl:px-32 relative z-10">
        <div className="max-w-md w-full mx-auto">
          <Link to="/" className="flex items-center gap-2 mb-12">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl">K</div>
            <span className="text-2xl font-bold tracking-tight text-dark dark:text-white">KMD Academy</span>
          </Link>
          
          <h1 className="text-4xl font-extrabold text-dark dark:text-white mb-4">Get Started!</h1>
          <p className="text-gray-500 mb-10">Create your account and start learning smarter today.</p>
          
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-dark dark:text-white uppercase tracking-widest">First Name</label>
                <input 
                  type="text" 
                  placeholder="John" 
                  className="w-full px-6 py-4 bg-surface dark:bg-white/5 border border-gray-100 dark:border-white/5 rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all text-dark dark:text-white font-medium"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-dark dark:text-white uppercase tracking-widest">Last Name</label>
                <input 
                  type="text" 
                  placeholder="Doe" 
                  className="w-full px-6 py-4 bg-surface dark:bg-white/5 border border-gray-100 dark:border-white/5 rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all text-dark dark:text-white font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-dark dark:text-white uppercase tracking-widest">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="email" 
                  placeholder="name@example.com" 
                  className="w-full pl-12 pr-6 py-4 bg-surface dark:bg-white/5 border border-gray-100 dark:border-white/5 rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all text-dark dark:text-white font-medium"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-dark dark:text-white uppercase tracking-widest">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  className="w-full pl-12 pr-6 py-4 bg-surface dark:bg-white/5 border border-gray-100 dark:border-white/5 rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all text-dark dark:text-white font-medium"
                />
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <input type="checkbox" id="terms" className="w-5 h-5 mt-0.5 rounded-lg border-gray-200 text-primary focus:ring-primary/20" />
              <label htmlFor="terms" className="text-sm text-gray-500 font-medium cursor-pointer leading-relaxed">
                I agree to the <a href="#" className="text-primary font-bold hover:underline">Terms of Service</a> and <a href="#" className="text-primary font-bold hover:underline">Privacy Policy</a>.
              </label>
            </div>
            
            <Link to="/dashboard">
              <Button className="w-full py-5 text-lg mt-4">Create Account</Button>
            </Link>
          </form>
          
          <div className="relative my-10">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100 dark:border-white/5"></div></div>
            <div className="relative flex justify-center text-xs uppercase font-bold tracking-widest"><span className="bg-white dark:bg-dark px-4 text-gray-400">Or sign up with</span></div>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            {[Chrome, Facebook, Github].map((Icon, i) => (
              <button key={i} className="flex items-center justify-center py-4 border border-gray-100 dark:border-white/5 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/5 transition-all">
                <Icon size={20} className="text-gray-500" />
              </button>
            ))}
          </div>
          
          <p className="text-center mt-10 text-gray-500 font-medium">
            Already have an account? <Link to="/login" className="text-primary font-bold hover:underline">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
