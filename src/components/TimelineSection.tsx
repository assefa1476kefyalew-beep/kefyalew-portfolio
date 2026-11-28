import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE, EDUCATION } from '../data/portfolioData';

interface TimelineSectionProps {
  darkMode: boolean;
}

export const TimelineSection: React.FC<TimelineSectionProps> = ({ darkMode }) => {
  return (
    <section id="experience" className="py-20 relative w-full max-w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto space-y-3 mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-indigo-500/10 text-indigo-500 border border-indigo-500/20">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career & Academic Timeline</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Experience & Education Journey
          </h2>
          <p className={`text-base ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            My growth path across software engineering, enterprise telecommunications, and university academic distinction.
          </p>
        </motion.div>

        {/* Timeline Stream */}
        <div className="relative max-w-4xl mx-auto">
          {/* Center Vertical Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-500 via-blue-500 to-cyan-400 opacity-30 -translate-x-1/2" />

          <div className="space-y-12">
            
            {/* Experience Items */}
            {EXPERIENCE.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={exp.id} className="relative flex flex-col sm:flex-row items-center group">
                  
                  {/* Timeline Dot Icon */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 320, damping: 20, delay: 0.1 }}
                    className="absolute left-4 sm:left-1/2 -translate-x-1/2 z-10 p-2.5 rounded-full bg-gradient-to-tr from-indigo-600 to-cyan-400 text-white shadow-lg ring-4 ring-white dark:ring-slate-950"
                  >
                    <Briefcase className="w-4 h-4" />
                  </motion.div>

                  {/* Card Content */}
                  <div className={`w-full sm:w-1/2 pl-12 sm:pl-0 ${isEven ? 'sm:pr-12 sm:text-right' : 'sm:pl-12 sm:ml-auto'}`}>
                    <motion.div
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.5, delay: idx * 0.08 }}
                      whileHover={{ y: -4 }}
                      className={`p-6 rounded-2xl border transition-colors ${
                        darkMode
                          ? 'bg-slate-900/80 border-slate-800 text-white shadow-lg hover:border-indigo-500/40'
                          : 'bg-white border-slate-200 text-slate-800 shadow-sm hover:border-indigo-300'
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2 mb-2 sm:justify-start">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-indigo-500/10 text-indigo-500 border border-indigo-500/20">
                          {exp.type}
                        </span>
                        <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {exp.period}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold tracking-tight">{exp.role}</h3>
                      <p className="text-sm font-semibold text-indigo-600 dark:text-cyan-400 mb-3">
                        {exp.company} • <span className="text-xs text-slate-400 font-normal">{exp.location}</span>
                      </p>

                      <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 text-left">
                        {exp.description.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech Stack Pills */}
                      <div className="flex flex-wrap gap-1.5 pt-4 mt-4 border-t border-slate-200 dark:border-slate-800">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                    </motion.div>
                  </div>

                </div>
              );
            })}

            {/* Education Milestone Item */}
            {EDUCATION.map((edu, eduIdx) => {
              const isEven = (EXPERIENCE.length + eduIdx) % 2 === 0;
              return (
                <div key={edu.id} className="relative flex flex-col sm:flex-row items-center group">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 320, damping: 20, delay: 0.1 }}
                    className="absolute left-4 sm:left-1/2 -translate-x-1/2 z-10 p-2.5 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 text-white shadow-lg ring-4 ring-white dark:ring-slate-950"
                  >
                    <GraduationCap className="w-4 h-4" />
                  </motion.div>

                  <div className={`w-full sm:w-1/2 pl-12 sm:pl-0 ${isEven ? 'sm:pr-12 sm:text-right' : 'sm:pl-12 sm:ml-auto'}`}>
                    <motion.div
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.5 }}
                      whileHover={{ y: -4 }}
                      className={`p-6 rounded-2xl border transition-colors ${
                        darkMode
                          ? 'bg-slate-900/80 border-slate-800 text-white shadow-lg hover:border-emerald-500/40'
                          : 'bg-white border-slate-200 text-slate-800 shadow-sm hover:border-emerald-300'
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2 mb-2 sm:justify-start">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                          Degree Conferred
                        </span>
                        <span className="text-xs font-mono text-slate-400">{edu.period}</span>
                      </div>

                      <h3 className="text-lg font-bold tracking-tight">{edu.degree}</h3>
                      <p className="text-sm font-semibold text-emerald-500 mb-2">{edu.institution}</p>
                      <p className="text-xs font-mono font-bold text-indigo-500">GPA: {edu.gpa} (Great Distinction)</p>
                    </motion.div>
                  </div>
                </div>
              );
            })}

          </div>
        </div>

      </div>
    </section>
  );
};
