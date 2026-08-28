import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Sparkles, 
  CheckCircle2, 
  BarChart, 
  BrainCircuit, 
  Zap, 
  TrendingUp, 
  FileSpreadsheet, 
  Layers 
} from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import AnimatedCounter from '../ui/AnimatedCounter';
import ScrollReveal from '../ui/ScrollReveal';

export const About = () => {
  const stats = [
    {
      value: 10000,
      suffix: '+',
      label: 'Customer Records Analyzed',
      desc: 'Cleaned, structured & modeled',
      color: 'cyan',
      borderColor: 'border-t-electric-cyan',
      icon: Layers,
    },
    {
      value: 25,
      suffix: '%',
      label: 'Reporting Time Reduction',
      desc: 'Via automated BI visual scripts',
      color: 'purple',
      borderColor: 'border-t-cosmic-purple',
      icon: Zap,
    },
    {
      value: 8,
      suffix: '+',
      label: 'Verified Certifications',
      desc: 'Cambridge, Infosys, Cisco, TCS, HP',
      color: 'green',
      borderColor: 'border-t-data-green',
      icon: CheckCircle2,
    },
    {
      value: 20,
      suffix: '%',
      label: 'Insight Turnaround Boost',
      desc: 'Delivered at Novoditha InfoTech',
      color: 'violet',
      borderColor: 'border-t-stellar-violet',
      icon: TrendingUp,
    },
  ];

  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Section Eyebrow Header */}
      <ScrollReveal direction="up" className="text-center mb-16">
        <span className="font-mono text-xs md:text-sm text-electric-cyan tracking-widest uppercase mb-2 inline-block">
          // 01. About Me & Proven Impact
        </span>
        <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-warm-white tracking-tight">
          Pioneering Insights from <span className="text-gradient-purple-cyan">Complex Data</span>
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-cosmic-purple to-electric-cyan mx-auto mt-4 rounded-full" />
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: Bio Card & Abstract Data-Art Avatar */}
        <div className="lg:col-span-6 flex flex-col">
          <ScrollReveal direction="left" className="h-full">
            <GlassCard glow="purple" className="p-8 sm:p-10 h-full flex flex-col justify-between relative overflow-hidden border-cosmic-purple/30">
              {/* Background gradient decorative glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-cosmic-purple/15 rounded-full filter blur-[60px] pointer-events-none" />

              <div>
                {/* Avatar & Title Row */}
                <div className="flex items-center gap-5 mb-8">
                  <div className="relative group shrink-0">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-cosmic-purple via-stellar-violet to-electric-cyan p-[2px] shadow-[0_0_25px_rgba(108,61,232,0.5)]">
                      <div className="w-full h-full rounded-2xl bg-card-surface flex flex-col items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-glow-conic opacity-20 animate-spin-slow" />
                        <span className="font-display font-black text-2xl sm:text-3xl text-warm-white z-10">
                          SC
                        </span>
                        <span className="font-mono text-[9px] text-electric-cyan z-10 font-bold uppercase tracking-tighter">
                          Data Pro
                        </span>
                      </div>
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-deep-space border-2 border-data-green flex items-center justify-center">
                      <span className="w-2 h-2 rounded-full bg-data-green animate-ping" />
                    </div>
                  </div>

                  <div>
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-mono bg-electric-cyan/10 text-electric-cyan border border-electric-cyan/30 mb-1.5">
                      Aspiring Data Analyst
                    </span>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-warm-white">
                      Chavidi Sravanthi
                    </h3>
                    <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-lavender font-eyebrow mt-1">
                      <GraduationCap className="w-4 h-4 text-stellar-violet" />
                      <span>B.Sc Computer Science (2023–2026)</span>
                    </div>
                  </div>
                </div>

                {/* Academic Highlights Pill */}
                <div className="p-4 rounded-xl bg-card-surface/80 border border-cosmic-purple/20 mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-cosmic-purple/20 border border-cosmic-purple/40 flex items-center justify-center text-electric-cyan">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-lavender">Malla Reddy University</p>
                      <p className="text-sm font-display font-semibold text-warm-white">Hyderabad, Telangana</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-mono text-muted-lavender">CGPA Score</span>
                    <p className="text-base sm:text-lg font-display font-bold text-data-green">8.66 / 10</p>
                  </div>
                </div>

                {/* Narrative Bio */}
                <div className="space-y-4 text-muted-lavender text-sm sm:text-base leading-relaxed">
                  <p>
                    I am a results-driven, detail-oriented <strong className="text-warm-white font-semibold">Data Analyst</strong> currently pursuing my degree in Computer Science. My focus is centered on bridging the gap between raw statistical data and practical executive decision-making.
                  </p>
                  <p>
                    Through hands-on internships at <span className="text-electric-cyan font-medium">Future Interns</span> and <span className="text-stellar-violet font-medium">Novoditha InfoTech</span>, I have engineered data validation routines, automated exploratory workflows in Python, and published multi-page interactive Power BI dashboards that cut reporting latency by 25%.
                  </p>
                </div>
              </div>

              {/* Core Philosophy Tagline */}
              <div className="mt-8 pt-6 border-t border-cosmic-purple/20 flex items-center gap-3 text-xs font-mono text-electric-cyan/90">
                <BrainCircuit className="w-4 h-4 shrink-0 text-electric-cyan animate-pulse" />
                <span>"Turning noisy data into clear, actionable executive strategy."</span>
              </div>
            </GlassCard>
          </ScrollReveal>
        </div>

        {/* Right Column: Animated Stats & Metric Cards */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <ScrollReveal
                key={stat.label}
                direction="up"
                delay={0.15 * index}
                className="h-full"
              >
                <GlassCard
                  glow={stat.color}
                  className={`p-6 sm:p-7 h-full flex flex-col justify-between border-t-4 ${stat.borderColor} relative overflow-hidden`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-card-surface/80 border border-cosmic-purple/30 flex items-center justify-center text-warm-white shadow-inner">
                      <Icon className="w-5 h-5 text-electric-cyan" />
                    </div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-muted-lavender/60">
                      Metric #{index + 1}
                    </span>
                  </div>

                  <div>
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      className="text-4xl sm:text-5xl text-warm-white mb-2"
                    />
                    <h4 className="font-display font-bold text-base text-warm-white mb-1">
                      {stat.label}
                    </h4>
                    <p className="text-xs text-muted-lavender leading-relaxed">
                      {stat.desc}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-data-green flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-data-green" /> Verified
                    </span>
                    <span className="text-[11px] font-mono text-muted-lavender/70">
                      2023–2024
                    </span>
                  </div>
                </GlassCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
