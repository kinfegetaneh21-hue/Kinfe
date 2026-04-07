import React from 'react';
import { motion } from 'motion/react';
import { Award, Users, Target, Heart, ChevronRight, Sparkles } from 'lucide-react';
import SectionTitle from '../components/common/SectionTitle';
import Button from '../components/common/Button';

const AboutPage = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="pt-32 pb-24 bg-dark text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-bold uppercase tracking-widest text-sm mb-6 block">Our Mission</span>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-8 leading-tight max-w-4xl mx-auto">
              Empowering the Next Generation of <span className="text-primary">Ethiopian Scholars</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed mb-12">
              KMD Academy was founded with a single vision: to make high-quality freshman university education accessible, engaging, and effective for every student in Ethiopia.
            </p>
            <div className="flex justify-center gap-6">
              <Button size="lg">Join Our Community</Button>
              <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10">Learn More</Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Vision & Values */}
      <section className="py-24 bg-white dark:bg-dark">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <SectionTitle 
                subtitle="Why We Exist" 
                title="Bridging the Gap in Freshman Education" 
              />
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                The first year of university is often the most challenging. Students face new academic standards, complex subjects, and a fast-paced environment.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-10 leading-relaxed">
                KMD Academy provides the support system students need to not just survive, but thrive. We combine expert teaching with modern technology to create a learning experience that works.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary"><Target size={24} /></div>
                  <h4 className="text-xl font-bold text-dark dark:text-white">Focused Learning</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">Curriculum tailored specifically for Ethiopian freshman courses.</p>
                </div>
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary"><Heart size={24} /></div>
                  <h4 className="text-xl font-bold text-dark dark:text-white">Student Centered</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">Every feature is built based on real student feedback and needs.</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-surface dark:bg-white/5 rounded-[3rem] p-4 shadow-2xl border border-gray-100 dark:border-white/5">
                <img src="https://picsum.photos/seed/students/800/1000" className="rounded-[2.5rem] w-full shadow-lg" alt="Students Learning" />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-primary p-8 rounded-[2.5rem] text-white shadow-2xl hidden md:block">
                <div className="text-4xl font-extrabold mb-1">15k+</div>
                <div className="text-xs font-bold uppercase tracking-widest text-white/60">Active Students</div>
              </div>
            </motion.div>
          </div>

          {/* Team Placeholder */}
          <div className="text-center mb-20">
            <SectionTitle 
              centered 
              subtitle="The Minds Behind KMD" 
              title="Expert Educators & Tech Visionaries" 
            />
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { name: "Dr. Selamawit H.", role: "Academic Director", image: "https://i.pravatar.cc/300?u=selam" },
              { name: "Kinfe Getaneh", role: "Founder & CEO", image: "https://i.pravatar.cc/300?u=kinfe" },
              { name: "Dawit S.", role: "CTO", image: "https://i.pravatar.cc/300?u=dawit" }
            ].map((member, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="text-center"
              >
                <div className="relative mb-6 inline-block group">
                  <img src={member.image} className="w-64 h-64 rounded-[3rem] object-cover shadow-xl group-hover:scale-105 transition-transform duration-500" alt={member.name} />
                  <div className="absolute inset-0 bg-primary/20 rounded-[3rem] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <h4 className="text-2xl font-bold text-dark dark:text-white mb-2">{member.name}</h4>
                <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
