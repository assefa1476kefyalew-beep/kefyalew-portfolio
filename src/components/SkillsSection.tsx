import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Code2, Search, Cpu, Server, Layout, BrainCircuit, Sparkles, Filter } from 'lucide-react';
import { soundEffects } from '../utils/audio';

interface SkillsSectionProps {
  darkMode: boolean;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ darkMode }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categoryIcons: Record<string, React.ElementType> = {
    Code2,
    Layout,
    Server,
    BrainCircuit
  };

  // Filter skills based on search and active category
  const filteredCategories = SKILL_CATEGORIES.map((cat) => {
    if (activeCategory !== 'All' && cat.name !== activeCategory) {
      return { ...cat, skills: [] };
    }
    const filteredSkills = cat.skills.filter((skill) =>
      skill.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return { ...cat, skills: filteredSkills };
  }).filter((cat) => cat.skills.length > 0);

  return (
    <section id="skills" className="py-20 relative w-full max-w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto space-y-3 mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-cyan-500/10 text-cyan-500 border border-cyan-500/20">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Skills & Technical Expertise
          </h2>
          <p className={`text-base ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Comprehensive toolset spanning languages, full-stack frameworks, databases, and computer science fundamentals.
          </p>
        </motion.div>

        {/* Filter Controls & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 p-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-300/80 dark:border-slate-800 shadow-sm w-full md:w-auto">
            <button
              onClick={() => {
                soundEffects.playClick();
                setActiveCategory('All');
              }}
              className={`relative px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                activeCategory === 'All'
                  ? 'text-white font-bold'
                  : darkMode
                  ? 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/60'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 hover:text-slate-900 border border-slate-200'
              }`}
            >
              {activeCategory === 'All' && (
                <motion.span
                  layoutId="activeSkillCategory"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-xl bg-indigo-600 shadow-md -z-0"
                />
              )}
              <span className="relative z-10">All Skills</span>
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.name}
                onClick={() => {
                  soundEffects.playClick();
                  setActiveCategory(cat.name);
                }}
                className={`relative px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  activeCategory === cat.name
                    ? 'text-white font-bold'
                    : darkMode
                    ? 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/60'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 hover:text-slate-900 border border-slate-200'
                }`}
              >
                {activeCategory === cat.name && (
                  <motion.span
                    layoutId="activeSkillCategory"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-indigo-600 shadow-md -z-0"
                  />
                )}
                <span className="relative z-10">{cat.name}</span>
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Filter skills (e.g., Python)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-9 pr-4 py-2.5 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                darkMode
                  ? 'bg-slate-900 border border-slate-800 text-white placeholder-slate-500'
                  : 'bg-white border border-slate-300 text-slate-900 placeholder-slate-400 shadow-sm focus:bg-white'
              }`}
            />
          </div>

        </div>

        {/* Skills Categories Display */}
        <div className="space-y-8">
          {filteredCategories.map((cat, catIdx) => {
            const CategoryIcon = categoryIcons[cat.iconName] || Code2;
            return (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: catIdx * 0.06 }}
                className={`p-6 sm:p-7 rounded-2xl border transition-all ${
                  darkMode
                    ? 'bg-slate-900/60 border-slate-800/80 backdrop-blur-sm'
                    : 'bg-white border-slate-200/90 shadow-sm hover:shadow-md'
                }`}
              >
                {/* Category Header Banner */}
                <div className="flex items-center justify-between gap-3 pb-5 mb-5 border-b border-slate-100 dark:border-slate-800/80">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl border ${
                      darkMode 
                        ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400' 
                        : 'bg-indigo-50 border-indigo-200/80 text-indigo-600 shadow-xs'
                    }`}>
                      <CategoryIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className={`text-lg sm:text-xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                        {cat.name}
                      </h3>
                      <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                        Specialized competencies & tooling
                      </p>
                    </div>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-mono font-semibold border ${
                    darkMode 
                      ? 'bg-slate-800 text-slate-300 border-slate-700' 
                      : 'bg-slate-100 text-slate-700 border-slate-200'
                  }`}>
                    {cat.skills.length} {cat.skills.length === 1 ? 'skill' : 'skills'}
                  </span>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {cat.skills.map((skill, sIdx) => (
                    <motion.div
                      key={skill.name}
                      layout
                      initial={{ opacity: 0, y: 12, scale: 0.96 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: sIdx * 0.04 }}
                      whileHover={{ y: -4, scale: 1.015 }}
                      className={`p-4 rounded-xl border transition-colors ${
                        darkMode
                          ? 'bg-slate-950/60 border-slate-800/80 hover:border-indigo-500/40 hover:shadow-lg hover:shadow-indigo-500/10'
                          : 'bg-slate-50/90 hover:bg-white border-slate-200/90 hover:border-indigo-300 hover:shadow-md'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                            {skill.name}
                          </span>
                          {skill.featured && (
                            <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold border ${
                              darkMode
                                ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                                : 'bg-amber-100 text-amber-800 border-amber-300'
                            }`}>
                              Core
                            </span>
                          )}
                        </div>
                        <span className={`text-xs font-mono font-bold ${
                          darkMode ? 'text-indigo-400' : 'text-indigo-600'
                        }`}>
                          {skill.experience}
                        </span>
                      </div>

                      {/* Progress Bar */}
                      <div className={`w-full h-2 rounded-full overflow-hidden ${
                        darkMode ? 'bg-slate-800' : 'bg-slate-200'
                      }`}>
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                          viewport={{ once: true }}
                          className="bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-500 h-full rounded-full"
                        />
                      </div>

                      <div className={`flex justify-between items-center mt-2 text-[11px] font-mono font-medium ${
                        darkMode ? 'text-slate-400' : 'text-slate-600'
                      }`}>
                        <span>Proficiency</span>
                        <span className="font-semibold">{skill.level}%</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}

          {filteredCategories.length === 0 && (
            <div className={`text-center py-12 rounded-2xl border ${
              darkMode ? 'border-slate-800 text-slate-400' : 'bg-white border-slate-200 text-slate-500 shadow-sm'
            }`}>
              No skills found matching "{searchQuery}".
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
