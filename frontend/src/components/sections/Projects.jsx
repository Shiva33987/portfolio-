import React from 'react';
import Tilt from 'react-parallax-tilt';
import { Link } from 'react-router-dom';
import { 
  ExternalLink, 
  ArrowUpRight, 
  Sparkles, 
  LayoutDashboard, 
  Calendar, 
  BarChart2, 
  CheckCircle2, 
  TrendingUp, 
  Database,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { GithubIcon } from '../ui/SocialIcons';
import GlassCard from '../ui/GlassCard';
import NeonBadge from '../ui/NeonBadge';
import ScrollReveal from '../ui/ScrollReveal';
import { featuredProject, secondaryProjects } from '../../data/projects';

export const Projects = () => {
  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Section Header */}
      <ScrollReveal direction="up" className="text-center mb-16">
        <span className="font-mono text-xs md:text-sm text-electric-cyan tracking-widest uppercase mb-2 inline-block">
          // 03. Applied Engineering & Analytics
        </span>
        <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-warm-white tracking-tight">
          Featured <span className="text-gradient-purple-cyan">Projects & Dashboards</span>
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-cosmic-purple via-stellar-violet to-electric-cyan mx-auto mt-4 rounded-full" />
        <p className="text-muted-lavender text-sm sm:text-base max-w-2xl mx-auto mt-4 font-normal">
          Real-world data analytics projects, automated business intelligence systems, and interactive React dashboards.
        </p>
      </ScrollReveal>

      {/* FEATURED PROJECT CARD: Employee Management Dashboard (Full Width) */}
      <ScrollReveal direction="up" className="mb-14">
        <Tilt
          tiltMaxAngleX={4}
          tiltMaxAngleY={4}
          perspective={1200}
          transitionSpeed={1000}
          scale={1.01}
          className="rounded-3xl"
        >
          <div className="relative rounded-3xl p-6 sm:p-10 bg-gradient-to-br from-card-surface/90 via-deep-space/95 to-card-surface/80 border-2 border-cosmic-purple/40 hover:border-electric-cyan/70 shadow-[0_0_40px_rgba(108,61,232,0.25)] hover:shadow-[0_0_50px_rgba(0,212,255,0.4)] transition-all duration-500 overflow-hidden">
            {/* Background glowing gradients */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-cosmic-purple/15 rounded-full filter blur-[80px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-electric-cyan/10 rounded-full filter blur-[80px] pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Details Column */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-data-green/15 text-data-green border border-data-green/40 shadow-[0_0_15px_rgba(57,255,154,0.3)]">
                    {featuredProject.badge}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-cosmic-purple/20 text-warm-white border border-cosmic-purple/40">
                    Role: {featuredProject.role}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-warm-white tracking-tight">
                    {featuredProject.title}
                  </h3>
                  <p className="text-muted-lavender text-sm sm:text-base leading-relaxed mt-3">
                    {featuredProject.description}
                  </p>
                </div>

                {/* Tech stack chips */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {featuredProject.techStack.map((tech) => (
                    <NeonBadge key={tech} color="cyan" size="sm">
                      {tech}
                    </NeonBadge>
                  ))}
                </div>

                {/* Key feature bullet points */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {featuredProject.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-warm-white/90">
                      <span className="w-1.5 h-1.5 rounded-full bg-electric-cyan shrink-0" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-4 pt-4">
                  <Link
                    to="/projects/employee-dashboard"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-display font-bold text-sm text-deep-space bg-gradient-to-r from-electric-cyan via-[#5eead4] to-data-green shadow-[0_0_25px_rgba(0,212,255,0.5)] hover:shadow-[0_0_35px_rgba(0,212,255,0.8)] transition-all transform hover:scale-105 active:scale-95"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>Launch Live Interactive Dashboard</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <a
                    href="https://github.com/chavidisravanthi/employee-management-dashboard"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-display font-medium text-sm text-warm-white bg-card-surface/80 border border-cosmic-purple/40 hover:border-electric-cyan hover:bg-cosmic-purple/20 transition-all"
                  >
                    <GithubIcon className="w-4 h-4 text-electric-cyan" />
                    <span>Source Code</span>
                  </a>
                </div>
              </div>

              {/* Right Mini Live Dashboard Preview */}
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl bg-deep-space/90 border border-cosmic-purple/40 p-5 shadow-2xl backdrop-blur-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                      <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                      <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                      <span className="font-mono text-xs text-muted-lavender ml-2">employee_dashboard.jsx</span>
                    </div>
                    <span className="text-[10px] font-mono text-data-green bg-data-green/10 px-2 py-0.5 rounded border border-data-green/30">
                      LIVE STATE
                    </span>
                  </div>

                  {/* Mini Profile preview */}
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-card-surface/60 border border-cosmic-purple/20">
                    <div className="w-11 h-11 rounded-xl bg-cosmic-purple/30 border border-cosmic-purple/60 flex items-center justify-center font-display font-bold text-electric-cyan text-sm">
                      PS
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-sm text-warm-white">Priya Sharma</h4>
                      <p className="text-xs text-muted-lavender">Senior Data Analyst · BI Team</p>
                    </div>
                    <div className="ml-auto flex items-center gap-1 text-[11px] font-mono text-data-green bg-data-green/10 px-2 py-1 rounded">
                      <span className="w-1.5 h-1.5 rounded-full bg-data-green animate-pulse" />
                      Active
                    </div>
                  </div>

                  {/* 4 Mini KPI cards */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="p-2.5 rounded-xl bg-card-surface/50 border border-white/5">
                      <span className="text-[10px] font-mono text-muted-lavender">Tasks Completed</span>
                      <p className="text-base font-display font-bold text-electric-cyan">87 / 100</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-card-surface/50 border border-white/5">
                      <span className="text-[10px] font-mono text-muted-lavender">Attendance Rate</span>
                      <p className="text-base font-display font-bold text-data-green">92%</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-card-surface/50 border border-white/5">
                      <span className="text-[10px] font-mono text-muted-lavender">Performance Score</span>
                      <p className="text-base font-display font-bold text-stellar-violet">4.8 / 5.0 ⭐</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-card-surface/50 border border-white/5">
                      <span className="text-[10px] font-mono text-muted-lavender">Projects Delivered</span>
                      <p className="text-base font-display font-bold text-warm-white">12 Done</p>
                    </div>
                  </div>

                  {/* Mini Heatmap preview simulation */}
                  <div className="p-3 rounded-xl bg-card-surface/40 border border-white/5 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-muted-lavender">
                      <span>Monthly Attendance Heatmap</span>
                      <span className="text-data-green font-bold">22 Present</span>
                    </div>
                    <div className="grid grid-cols-7 gap-1">
                      {Array.from({ length: 28 }).map((_, i) => {
                        const isAbsent = i === 9 || i === 18;
                        const isLeave = i === 14;
                        const isWeekend = i % 7 === 5 || i % 7 === 6;
                        return (
                          <div
                            key={i}
                            className={`h-3 rounded-sm ${
                              isWeekend
                                ? 'bg-deep-space border border-white/10'
                                : isAbsent
                                ? 'bg-red-500/70'
                                : isLeave
                                ? 'bg-amber-400/70'
                                : 'bg-data-green/80'
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Tilt>
      </ScrollReveal>

      {/* SECONDARY PROJECTS GRID (3 Columns) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {secondaryProjects.map((project, index) => (
          <ScrollReveal
            key={project.id}
            direction="up"
            delay={0.15 * index}
            className="h-full"
          >
            <Tilt
              tiltMaxAngleX={6}
              tiltMaxAngleY={6}
              perspective={1000}
              transitionSpeed={800}
              scale={1.02}
              className="h-full"
            >
              <GlassCard
                glow={project.accent}
                className="p-6 sm:p-7 h-full flex flex-col justify-between relative overflow-hidden"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono text-electric-cyan uppercase tracking-wider font-semibold">
                      {project.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-white/5 border border-white/10 text-muted-lavender">
                      {project.metrics}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-warm-white mb-3 hover:text-electric-cyan transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-muted-lavender text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-deep-space/80 border border-cosmic-purple/30 text-warm-white/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-cosmic-purple/20 flex items-center justify-between">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-electric-cyan hover:text-warm-white transition-colors"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>View Repository</span>
                  </a>
                  <span className="text-xs text-muted-lavender/50 font-mono">
                    0{index + 1} //
                  </span>
                </div>
              </GlassCard>
            </Tilt>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};

export default Projects;
