import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Sparkles, CheckCircle2, GraduationCap, ArrowUpRight } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import ScrollReveal from '../ui/ScrollReveal';
import { experiences, education } from '../../data/experience';

export const Experience = () => {
  return (
    <section id="experience" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto z-10">
      {/* Section Header */}
      <ScrollReveal direction="up" className="text-center mb-16">
        <span className="font-mono text-xs md:text-sm text-electric-cyan tracking-widest uppercase mb-2 inline-block">
          // 04. Career & Practical Experience
        </span>
        <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-warm-white tracking-tight">
          Work <span className="text-gradient-purple-cyan">Experience & Timeline</span>
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-cosmic-purple to-electric-cyan mx-auto mt-4 rounded-full" />
        <p className="text-muted-lavender text-sm sm:text-base max-w-2xl mx-auto mt-4 font-normal">
          Demonstrated track record of delivering statistical insights, automated dashboards, and data cleaning pipelines.
        </p>
      </ScrollReveal>

      {/* Vertical Timeline */}
      <div className="relative border-l-2 border-cosmic-purple/30 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">
        {/* Experience Entries */}
        {experiences.map((exp, index) => (
          <ScrollReveal
            key={exp.company}
            direction="left"
            delay={index * 0.2}
            className="relative"
          >
            {/* Timeline node icon */}
            <div className="absolute -left-[35px] sm:-left-[51px] top-6 w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-deep-space border-2 border-electric-cyan flex items-center justify-center shadow-[0_0_20px_rgba(0,212,255,0.6)] z-20">
              <Briefcase className="w-4 h-4 text-electric-cyan" />
            </div>

            <GlassCard
              glow="cyan"
              className="p-6 sm:p-8 border-cosmic-purple/30 relative overflow-hidden"
            >
              {/* Header row */}
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-cosmic-purple/30 text-warm-white border border-cosmic-purple/50">
                      {exp.badge}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-muted-lavender font-mono">
                      <MapPin className="w-3 h-3 text-stellar-violet" />
                      {exp.location}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-warm-white">
                    {exp.company}
                  </h3>
                  <p className="font-mono text-sm sm:text-base text-electric-cyan font-semibold mt-0.5">
                    {exp.role}
                  </p>
                </div>

                <div className="px-4 py-1.5 rounded-xl bg-cosmic-purple/20 border border-cosmic-purple/50 text-warm-white font-mono text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-[0_0_15px_rgba(108,61,232,0.3)]">
                  <Calendar className="w-3.5 h-3.5 text-electric-cyan" />
                  <span>{exp.period}</span>
                </div>
              </div>

              {/* Bullet Points */}
              <ul className="space-y-2.5 mb-6 text-sm text-muted-lavender leading-relaxed">
                {exp.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-data-green mt-2 shrink-0 shadow-[0_0_6px_#39FF9A]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Skills Tags */}
              <div className="pt-4 border-t border-white/5 flex flex-wrap gap-2">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-card-surface border border-cosmic-purple/30 text-warm-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </GlassCard>
          </ScrollReveal>
        ))}

        {/* Education Timeline Entry */}
        <ScrollReveal direction="left" delay={0.4} className="relative">
          <div className="absolute -left-[35px] sm:-left-[51px] top-6 w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-deep-space border-2 border-data-green flex items-center justify-center shadow-[0_0_20px_rgba(57,255,154,0.6)] z-20">
            <GraduationCap className="w-4 h-4 text-data-green" />
          </div>

          <GlassCard glow="green" className="p-6 sm:p-8 border-data-green/30 relative overflow-hidden">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-data-green/20 text-data-green border border-data-green/40">
                    Degree Education
                  </span>
                  <span className="text-xs text-muted-lavender font-mono">
                    Hyderabad, India
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-warm-white">
                  {education.institution}
                </h3>
                <p className="font-mono text-sm sm:text-base text-data-green font-semibold mt-0.5">
                  {education.degree}
                </p>
              </div>

              <div className="flex flex-col items-end gap-1">
                <div className="px-4 py-1.5 rounded-xl bg-data-green/15 border border-data-green/40 text-data-green font-mono text-xs sm:text-sm font-bold flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{education.period}</span>
                </div>
                <span className="text-xs font-mono text-warm-white bg-card-surface/80 px-2 py-0.5 rounded border border-white/10">
                  CGPA: <strong className="text-data-green font-bold">{education.cgpa}</strong>
                </span>
              </div>
            </div>

            <ul className="space-y-2 mb-4 text-sm text-muted-lavender">
              {education.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-electric-cyan mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Experience;
