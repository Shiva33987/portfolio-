import React from 'react';
import { motion } from 'framer-motion';
import Typewriter from 'typewriter-effect';
import { ArrowDown, ArrowUpRight, FileText, LayoutDashboard, Sparkles, Database, TrendingUp } from 'lucide-react';
import { useMouseParallax } from '../../hooks/useMouseParallax';

export const Hero = ({ onOpenResume }) => {
  const parallaxOffset = useMouseParallax(0.035);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.16,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const nameVariants = {
    hidden: { opacity: 0, scale: 0.92, y: 25 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background Floating Cosmic Orbs with Parallax */}
      <div
        className="absolute top-1/4 -left-20 w-80 sm:w-96 h-80 sm:h-96 rounded-full bg-cosmic-purple/25 filter blur-[90px] animate-float pointer-events-none"
        style={{
          transform: `translate(${parallaxOffset.x * -1}px, ${parallaxOffset.y * -1}px)`,
        }}
      />
      <div
        className="absolute bottom-1/4 -right-20 w-80 sm:w-96 h-80 sm:h-96 rounded-full bg-electric-cyan/20 filter blur-[95px] animate-float-slow pointer-events-none"
        style={{
          transform: `translate(${parallaxOffset.x}px, ${parallaxOffset.y}px)`,
        }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full bg-stellar-violet/10 filter blur-[120px] pointer-events-none" />

      {/* Grid Pattern Accent overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1a3a0a_1px,transparent_1px),linear-gradient(to_bottom,#1f1a3a0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Eyebrow Greeting Badge */}
          <motion.div variants={itemVariants} className="mb-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cosmic-purple/15 border border-cosmic-purple/40 text-warm-white text-xs md:text-sm font-eyebrow backdrop-blur-md shadow-[0_0_20px_rgba(108,61,232,0.3)]">
              <span className="text-base">👋</span>
              <span className="text-muted-lavender">Hello World, I'm</span>
              <span className="font-semibold text-electric-cyan">Chavidi Sravanthi</span>
            </span>
          </motion.div>

          {/* Name Display Header */}
          <motion.h1
            variants={nameVariants}
            className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-warm-white mb-4 drop-shadow-2xl"
          >
            <span className="hover:shimmer-text transition-all duration-300">
              Chavidi Sravanthi
            </span>
          </motion.h1>

          {/* Dynamic Typewriter Title */}
          <motion.div
            variants={itemVariants}
            className="h-12 sm:h-14 flex items-center justify-center font-mono font-bold text-xl sm:text-2xl md:text-3xl lg:text-4xl text-gradient-cyan mb-6"
          >
            <span className="text-muted-lavender/70 font-mono text-base sm:text-xl mr-2">&gt;</span>
            <Typewriter
              options={{
                strings: [
                  'Data Analyst',
                  'Python Developer',
                  'Power BI Expert',
                  'SQL Engineer',
                  'Business Intelligence Specialist'
                ],
                autoStart: true,
                loop: true,
                delay: 60,
                deleteSpeed: 35,
                wrapperClassName: 'typewriter-wrapper',
                cursorClassName: 'text-electric-cyan animate-pulse',
              }}
            />
          </motion.div>

          {/* Subtitle / Value Proposition */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg md:text-xl text-muted-lavender max-w-2xl mx-auto leading-relaxed mb-10 font-normal"
          >
            Transforming complex raw datasets into actionable insights, automated visual dashboards, and predictive intelligence that power smarter business decisions.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 w-full max-w-lg mb-12"
          >
            <a
              href="#projects"
              className="group relative inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-display font-bold text-sm md:text-base text-deep-space bg-gradient-to-r from-electric-cyan via-[#66E4FF] to-data-green shadow-[0_0_30px_rgba(0,212,255,0.4)] hover:shadow-[0_0_40px_rgba(0,212,255,0.7)] transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              <span>View My Work</span>
              <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </a>

            <button
              onClick={onOpenResume}
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-display font-semibold text-sm md:text-base text-warm-white bg-card-surface/80 border border-cosmic-purple/50 hover:border-electric-cyan hover:bg-cosmic-purple/20 hover:shadow-[0_0_25px_rgba(108,61,232,0.4)] transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              <FileText className="w-4 h-4 text-electric-cyan group-hover:scale-110 transition-transform" />
              <span>Interactive Resume</span>
            </button>
          </motion.div>

          {/* Quick Metrics Bar */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl w-full p-4 rounded-2xl bg-card-surface/40 border border-cosmic-purple/20 backdrop-blur-xl"
          >
            <div className="flex flex-col items-center p-2 rounded-xl bg-white/[0.02]">
              <span className="font-display font-bold text-lg sm:text-xl text-electric-cyan">8.66</span>
              <span className="text-[11px] font-mono text-muted-lavender">B.Sc CS CGPA</span>
            </div>
            <div className="flex flex-col items-center p-2 rounded-xl bg-white/[0.02]">
              <span className="font-display font-bold text-lg sm:text-xl text-data-green">10K+</span>
              <span className="text-[11px] font-mono text-muted-lavender">Records Analyzed</span>
            </div>
            <div className="flex flex-col items-center p-2 rounded-xl bg-white/[0.02]">
              <span className="font-display font-bold text-lg sm:text-xl text-stellar-violet">25%</span>
              <span className="text-[11px] font-mono text-muted-lavender">Reporting Time Cut</span>
            </div>
            <div className="flex flex-col items-center p-2 rounded-xl bg-white/[0.02]">
              <span className="font-display font-bold text-lg sm:text-xl text-warm-white">8+</span>
              <span className="text-[11px] font-mono text-muted-lavender">Certifications</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer z-10"
        onClick={() => {
          const aboutSection = document.querySelector('#about');
          if (aboutSection) aboutSection.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <span className="text-[10px] font-mono tracking-widest text-muted-lavender/60 uppercase">
          Explore
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 rounded-full border border-cosmic-purple/40 flex items-start justify-center p-1"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-electric-cyan" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
