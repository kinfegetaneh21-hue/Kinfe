import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Facebook, Twitter, Instagram, Youtube, MessageSquare } from 'lucide-react';
import SectionTitle from '../components/common/SectionTitle';
import Button from '../components/common/Button';

const ContactPage = () => {
  return (
    <div className="pt-24 pb-32 bg-surface dark:bg-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <SectionTitle 
            centered 
            subtitle="Get in Touch" 
            title="We're Here to Help You Succeed" 
          />
          <p className="text-lg text-gray-500 dark:text-gray-400">
            Have questions about our courses, pricing, or the platform? Our team is always ready to assist you.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-white dark:bg-dark-surface p-10 rounded-[2.5rem] border border-gray-100 dark:border-white/5 shadow-sm">
              <h3 className="text-2xl font-bold text-dark dark:text-white mb-8">Contact Information</h3>
              <ul className="space-y-8">
                <li className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0 shadow-sm">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Email Us</h4>
                    <p className="text-lg font-bold text-dark dark:text-white">support@kmdacademy.com</p>
                  </div>
                </li>
                <li className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary shrink-0 shadow-sm">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Call Us</h4>
                    <p className="text-lg font-bold text-dark dark:text-white">+251 911 223 344</p>
                  </div>
                </li>
                <li className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center text-accent shrink-0 shadow-sm">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Visit Us</h4>
                    <p className="text-lg font-bold text-dark dark:text-white">Addis Ababa, Ethiopia</p>
                  </div>
                </li>
              </ul>

              <div className="mt-12 pt-12 border-t border-gray-100 dark:border-white/5">
                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Follow Our Journey</h4>
                <div className="flex items-center gap-4">
                  {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                    <a key={i} href="#" className="w-12 h-12 bg-surface dark:bg-white/5 rounded-xl flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-all shadow-sm">
                      <Icon size={20} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-primary p-10 rounded-[2.5rem] text-white relative overflow-hidden shadow-2xl shadow-primary/20">
              <h3 className="text-2xl font-bold mb-4">Live Support</h3>
              <p className="text-white/70 mb-8 leading-relaxed">Need instant help? Our student support team is available for live chat during business hours.</p>
              <Button variant="secondary" className="w-full bg-white text-primary hover:bg-gray-100 flex items-center justify-center gap-2">
                <MessageSquare size={20} /> Start Live Chat
              </Button>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white dark:bg-dark-surface p-10 md:p-16 rounded-[3rem] border border-gray-100 dark:border-white/5 shadow-sm">
            <h3 className="text-3xl font-bold text-dark dark:text-white mb-4">Send Us a Message</h3>
            <p className="text-gray-500 mb-12">Fill out the form below and we'll get back to you within 24 hours.</p>
            
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    className="w-full px-6 py-4 bg-surface dark:bg-white/5 border border-gray-100 dark:border-white/5 rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all text-dark dark:text-white font-medium"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com" 
                    className="w-full px-6 py-4 bg-surface dark:bg-white/5 border border-gray-100 dark:border-white/5 rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all text-dark dark:text-white font-medium"
                  />
                </div>
              </div>
              
              <div className="space-y-3">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Subject</label>
                <select className="w-full px-6 py-4 bg-surface dark:bg-white/5 border border-gray-100 dark:border-white/5 rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all text-dark dark:text-white font-medium appearance-none">
                  <option>General Inquiry</option>
                  <option>Course Support</option>
                  <option>Technical Issue</option>
                  <option>Partnership</option>
                </select>
              </div>
              
              <div className="space-y-3">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Your Message</label>
                <textarea 
                  rows="6" 
                  placeholder="How can we help you?" 
                  className="w-full px-6 py-4 bg-surface dark:bg-white/5 border border-gray-100 dark:border-white/5 rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all text-dark dark:text-white font-medium resize-none"
                ></textarea>
              </div>
              
              <Button size="lg" className="w-full md:w-auto px-12 py-5 text-lg flex items-center justify-center gap-2">
                Send Message <Send size={20} />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
