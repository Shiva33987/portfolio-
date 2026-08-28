import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FileCode2, 
  BarChart3, 
  Database, 
  Table2, 
  Layers, 
  Cpu, 
  LineChart, 
  Activity, 
  Server, 
  FileSpreadsheet, 
  GitMerge, 
  PieChart, 
  Sparkles,
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import ScrollReveal from '../ui/ScrollReveal';
import { orbitSkills, skillCategories } from '../../data/skills';

// Icon Map
const iconMap = {
  FileCode2,
  BarChart3,
  Database,
  Table2,
  Layers,
  Cpu,
  LineChart,
  Activity,
  Server,
  FileSpreadsheet,
  GitMerge,
  PieChart,
};

export const Skills = () => {
  const [selectedSkill, setSelectedSkill] = useState(null);
  const { ref: barsRef, inView: barsInView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 overflow-hidden">
      {/* Section Header */}
      <ScrollReveal direction="up" className="text-center mb-16">
        <span className="font-mono text-xs md:text-sm text-electric-cyan tracking-widest uppercase mb-2 inline-block">
          // 02. Technical Arsenal
        </span>
        <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-warm-white tracking-tight">
          Skills & <span className="text-gradient-cyan">Data Technologies</span>
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-electric-cyan to-data-green mx-auto mt-4 rounded-full" />
        <p className="text-muted-lavender text-sm sm:text-base max-w-2xl mx-auto mt-4 font-normal">
          A balanced synergy of statistical programming, relational database engineering, and executive business intelligence tooling.
        </p>
      </ScrollReveal>

      {/* ZONE A: Radial Orbit Animation */}
      <div className="mb-24 flex flex-col items-center justify-center relative">
        <div className="text-center mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono text-stellar-violet bg-stellar-violet/10 border border-stellar-violet/30">
            <Sparkles className="w-3.5 h-3.5" /> Interactive Skill Planetary Orbit
          </span>
          <p className="text-xs text-muted-lavender/70 mt-1">Hover over nodes to inspect proficiency</p>
        </div>

        {/* Orbit Canvas / Circle Container */}
        <div className="relative w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] md:w-[560px] md:h-[560px] flex items-center justify-center">
          {/* Ambient Glows */}
          <div className="absolute inset-0 rounded-full bg-cosmic-purple/10 filter blur-[70px] pointer-events-none" />
          
          {/* Central Sun / Avatar Hub */}
          <div className="relative z-20 w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-card-surface border-2 border-electric-cyan flex flex-col items-center justify-center shadow-[0_0_35px_rgba(0,212,255,0.4)] transition-transform hover:scale-105">
            <div className="absolute inset-1 rounded-full bg-gradient-to-tr from-cosmic-purple/40 to-electric-cyan/20 animate-pulse-glow" />
            <span className="font-display font-black text-xl sm:text-2xl text-warm-white z-10">
              Sravanthi
            </span>
            <span className="font-mono text-[10px] text-data-green z-10 font-semibold tracking-wider uppercase">
              Core Stack
            </span>
            {selectedSkill && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute -bottom-10 bg-deep-space/95 border border-electric-cyan px-3 py-1 rounded-full text-xs font-mono text-electric-cyan whitespace-nowrap shadow-lg z-30"
              >
                {selectedSkill.name}: {selectedSkill.level}
              </motion.div>
            )}
          </div>

          {/* Inner Orbit Ring (Top 4 Core Skills) */}
          <div className="absolute w-[200px] h-[200px] sm:w-[280px] sm:h-[280px] md:w-[330px] md:h-[330px] rounded-full border border-cosmic-purple/35 animate-orbit">
            {orbitSkills.inner.map((skill, index) => {
              const Icon = iconMap[skill.icon] || FileCode2;
              const angle = (index * 360) / orbitSkills.inner.length;
              return (
                <div
                  key={skill.name}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                  style={{
                    transform: `rotate(${angle}deg) translate(${window.innerWidth < 640 ? 100 : 140}px) rotate(-${angle}deg)`,
                  }}
                >
                  <div
                    onMouseEnter={() => setSelectedSkill(skill)}
                    onMouseLeave={() => setSelectedSkill(null)}
                    className="animate-counter-orbit"
                  >
                    <div className="group relative flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-card-surface/90 border border-cosmic-purple/60 hover:border-electric-cyan shadow-[0_0_15px_rgba(108,61,232,0.3)] hover:shadow-[0_0_20px_rgba(0,212,255,0.6)] cursor-pointer transition-all hover:scale-125">
                      <Icon className="w-5 h-5 text-electric-cyan group-hover:text-data-green transition-colors" />
                      <span className="hidden sm:block absolute -bottom-5 text-[10px] font-mono text-warm-white whitespace-nowrap bg-deep-space/80 px-1.5 py-0.5 rounded border border-white/10">
                        {skill.name}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Outer Orbit Ring (Supporting Skills) */}
          <div className="absolute w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] md:w-[500px] md:h-[500px] rounded-full border border-electric-cyan/20 border-dashed animate-orbit-reverse">
            {orbitSkills.outer.map((skill, index) => {
              const Icon = iconMap[skill.icon] || Layers;
              const angle = (index * 360) / orbitSkills.outer.length;
              return (
                <div
                  key={skill.name}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                  style={{
                    transform: `rotate(${angle}deg) translate(${window.innerWidth < 640 ? 150 : 210}px) rotate(-${angle}deg)`,
                  }}
                >
                  <div
                    onMouseEnter={() => setSelectedSkill(skill)}
                    onMouseLeave={() => setSelectedSkill(null)}
                    className="animate-counter-orbit-reverse"
                  >
                    <div className="group relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-card-surface/90 border border-stellar-violet/50 hover:border-data-green shadow-[0_0_12px_rgba(155,93,229,0.25)] hover:shadow-[0_0_20px_rgba(57,255,154,0.5)] cursor-pointer transition-all hover:scale-125">
                      <Icon className="w-4 h-4 text-stellar-violet group-hover:text-data-green transition-colors" />
                      <span className="hidden sm:block absolute -bottom-5 text-[9px] font-mono text-muted-lavender whitespace-nowrap bg-deep-space/80 px-1 py-0.5 rounded border border-white/10">
                        {skill.name}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ZONE B: Category Cards with Animated Progress Bars */}
      <div ref={barsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {skillCategories.map((category, catIdx) => {
          const CatIcon = iconMap[category.icon] || FileCode2;
          return (
            <ScrollReveal
              key={category.title}
              direction="up"
              delay={0.15 * catIdx}
              className="h-full"
            >
              <GlassCard
                glow={category.accent}
                className={`p-6 sm:p-8 h-full flex flex-col justify-between border-l-4 ${category.borderColor}`}
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-cosmic-purple/20">
                    <div className="w-10 h-10 rounded-xl bg-card-surface/90 border border-cosmic-purple/40 flex items-center justify-center text-electric-cyan shadow-inner">
                      <CatIcon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-warm-white">
                      {category.title}
                    </h3>
                  </div>

                  {/* Skills List with Progress Bars */}
                  <div className="space-y-5">
                    {category.skills.map((skill) => (
                      <div key={skill.name} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs sm:text-sm">
                          <span className="font-medium text-warm-white font-eyebrow">
                            {skill.name}
                          </span>
                          <span className="font-mono text-electric-cyan font-semibold">
                            {skill.level}%
                          </span>
                        </div>

                        {/* Progress Bar Container */}
                        <div className="h-2 w-full bg-deep-space/80 rounded-full overflow-hidden p-[1px] border border-cosmic-purple/20">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: barsInView ? `${skill.level}%` : 0 }}
                            transition={{ duration: 1.2, delay: 0.2 + catIdx * 0.1, ease: 'easeOut' }}
                            className={`h-full rounded-full ${
                              category.accent === 'cyan'
                                ? 'bg-gradient-to-r from-cosmic-purple to-electric-cyan'
                                : category.accent === 'purple'
                                ? 'bg-gradient-to-r from-stellar-violet to-cosmic-purple'
                                : 'bg-gradient-to-r from-electric-cyan to-data-green'
                            }`}
                          />
                        </div>

                        <p className="text-[11px] text-muted-lavender/70 font-mono">
                          {skill.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-muted-lavender">
                  <span>Proficiency: Advanced</span>
                  <CheckCircle className="w-3.5 h-3.5 text-data-green" />
                </div>
              </GlassCard>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
