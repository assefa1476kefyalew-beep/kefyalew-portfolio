import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, BookOpen, Award, CheckCircle2, Code2, Cpu, Server, Shield, Sparkles, Layers, Network } from 'lucide-react';
import { EDUCATION, PERSONAL_INFO, SOFT_SKILLS } from '../data/portfolioData';

interface AboutSectionProps {
  darkMode: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ darkMode }) => {
  const edu = EDUCATION[0];

  const philosophyPoints = [
    {
      title: "Network & Systems Engineering",
      description: "Hands-on experience with routing, switching, network topology installation, and core banking mobile transaction systems.",
      icon: Network,
      color: "text-cyan-400"
    },
    {
      title: "Full-Stack & Database Engineering",
      description: "Building robust web solutions using React, Node.js, PHP, Python, and managing high-integrity MySQL & Oracle databases.",
      icon: Code2,
      color: "text-indigo-500"
    },
    {
      title: "Cybersecurity & System Defense",
      description: "Certified by CISCO and Google in cyber threat detection, network automation, and system administration security.",
      icon: Shield,
      color: "text-emerald-400"
    }
  ];

  return (
    <section id="about" className="py-20 relative w-full max-w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto space-y-3 mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background & Profile</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            About Me
          </h2>
          <p className={`text-base ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Dedicated Computer Science graduate from Hawassa University with a passion for software development, networking, and innovative problem solving.
          </p>
        </motion.div>

        {/* Education & Academic Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Main Degree Spotlight Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <div
              className={`p-6 sm:p-8 rounded-2xl border transition-all ${
                darkMode
                  ? 'bg-slate-900/80 border-slate-800 text-white shadow-xl shadow-black/30'
                  : 'bg-white border-slate-200 text-slate-800 shadow-sm'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="p-3.5 rounded-2xl bg-gradient-to-tr from-indigo-600 to-cyan-500 text-white shadow-lg">
                    <GraduationCap className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
                      {edu.degree} in {edu.field}
                    </h3>
                    <p className="text-sm font-medium text-indigo-600 dark:text-cyan-400">
                      {edu.institution}, {edu.location}
                    </p>
                    <p className="text-xs font-mono text-slate-400 mt-0.5">
                      Period: {edu.period}
                    </p>
                  </div>
                </div>

                <div className="px-3.5 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-mono font-bold">
                  GPA: {edu.gpa}
                </div>
              </div>

              {/* Profile Bio */}
              <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                <p>
                  {PERSONAL_INFO.bio}
                </p>
              </div>

              {/* Coursework Grid */}
              <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
                  Key Coursework Completed:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {edu.coursework.map((course, idx) => (
                    <span
                      key={idx}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                        darkMode
                          ? 'bg-slate-800/80 border-slate-700 text-slate-200 hover:border-slate-600'
                          : 'bg-slate-100 border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              {/* Soft Skills Badges */}
              <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  Core Soft & Professional Skills:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {SOFT_SKILLS.map((skill, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </motion.div>

          {/* Core CS Philosophy Cards */}
          <div className="lg:col-span-5 space-y-4">
            <motion.h3
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`text-xl font-bold tracking-tight mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}
            >
              Areas of Specialization
            </motion.h3>
            {philosophyPoints.map((point, idx) => {
              const Icon = point.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  whileHover={{ x: 6, scale: 1.01 }}
                  className={`p-5 rounded-2xl border transition-colors ${
                    darkMode
                      ? 'bg-slate-900/60 border-slate-800/80 hover:border-indigo-500/40 hover:shadow-lg hover:shadow-indigo-500/10'
                      : 'bg-white border-slate-200 shadow-sm hover:border-indigo-300 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className={`p-2.5 rounded-xl bg-slate-800/20 dark:bg-slate-800 ${point.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                        {point.title}
                      </h4>
                      <p className={`text-xs mt-1 leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                        {point.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

