import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Award, 
  CheckCircle2, 
  ShieldCheck, 
  Database, 
  Table2, 
  Sparkles, 
  Cpu, 
  BarChart3, 
  ExternalLink,
  X
} from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import ScrollReveal from '../ui/ScrollReveal';
import { certificationRows } from '../../data/certifications';

const iconMap = {
  Award,
  CheckCircle2,
  ShieldCheck,
  Database,
  Table2,
  Sparkles,
  Cpu,
  BarChart3,
};

export const Certifications = () => {
  const [activeCert, setActiveCert] = useState(null);

  // Duplicate for seamless infinite marquee loop
  const row1Items = [...certificationRows.row1, ...certificationRows.row1];
  const row2Items = [...certificationRows.row2, ...certificationRows.row2];

  return (
    <section id="certifications" className="relative py-24 z-10 overflow-hidden">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" className="text-center mb-16">
          <span className="font-mono text-xs md:text-sm text-electric-cyan tracking-widest uppercase mb-2 inline-block">
            // 05. Verified Credentials
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-warm-white tracking-tight">
            Certifications & <span className="text-gradient-cyan">Global Badges</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-electric-cyan to-stellar-violet mx-auto mt-4 rounded-full" />
          <p className="text-muted-lavender text-sm sm:text-base max-w-2xl mx-auto mt-4 font-normal">
            Continuous professional upskilling across premier institutions including Cambridge, Infosys, Cisco, TCS, and HP LIFE.
          </p>
        </ScrollReveal>
      </div>

      {/* Infinite Scrolling Carousels */}
      <div className="space-y-6 relative">
        {/* Gradient edge masks for sleek fade out on left and right */}
        <div className="absolute top-0 bottom-0 left-0 w-20 sm:w-32 bg-gradient-to-r from-deep-space to-transparent z-20 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-20 sm:w-32 bg-gradient-to-l from-deep-space to-transparent z-20 pointer-events-none" />

        {/* ROW 1: Forward Marquee */}
        <div className="flex overflow-hidden group">
          <div className="animate-marquee flex gap-5 py-2">
            {row1Items.map((cert, idx) => {
              const Icon = iconMap[cert.icon] || Award;
              return (
                <div
                  key={`${cert.code}-${idx}`}
                  onClick={() => setActiveCert(cert)}
                  className="w-[280px] sm:w-[320px] shrink-0 p-5 rounded-2xl bg-card-surface/70 border border-cosmic-purple/30 hover:border-electric-cyan/70 backdrop-blur-xl hover:shadow-[0_0_25px_rgba(0,212,255,0.35)] transition-all cursor-pointer transform hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-lg bg-cosmic-purple/20 border border-cosmic-purple/40 flex items-center justify-center text-electric-cyan">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-data-green/15 text-data-green border border-data-green/30">
                      {cert.rating}
                    </span>
                  </div>

                  <h4 className="font-display font-bold text-sm sm:text-base text-warm-white line-clamp-1 mb-1">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-muted-lavender font-eyebrow line-clamp-1 mb-3">
                    {cert.issuer}
                  </p>

                  <div className="flex items-center justify-between text-[10px] font-mono text-muted-lavender/60 pt-2 border-t border-white/5">
                    <span>ID: {cert.code}</span>
                    <span className="text-electric-cyan hover:underline flex items-center gap-0.5">
                      Verify <ExternalLink className="w-2.5 h-2.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ROW 2: Reverse Marquee */}
        <div className="flex overflow-hidden group">
          <div className="animate-marquee-reverse flex gap-5 py-2">
            {row2Items.map((cert, idx) => {
              const Icon = iconMap[cert.icon] || Award;
              return (
                <div
                  key={`${cert.code}-${idx}`}
                  onClick={() => setActiveCert(cert)}
                  className="w-[280px] sm:w-[320px] shrink-0 p-5 rounded-2xl bg-card-surface/70 border border-stellar-violet/30 hover:border-data-green/70 backdrop-blur-xl hover:shadow-[0_0_25px_rgba(57,255,154,0.35)] transition-all cursor-pointer transform hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-lg bg-stellar-violet/20 border border-stellar-violet/40 flex items-center justify-center text-data-green">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cosmic-purple/20 text-warm-white border border-cosmic-purple/40">
                      {cert.rating}
                    </span>
                  </div>

                  <h4 className="font-display font-bold text-sm sm:text-base text-warm-white line-clamp-1 mb-1">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-muted-lavender font-eyebrow line-clamp-1 mb-3">
                    {cert.issuer}
                  </p>

                  <div className="flex items-center justify-between text-[10px] font-mono text-muted-lavender/60 pt-2 border-t border-white/5">
                    <span>ID: {cert.code}</span>
                    <span className="text-data-green hover:underline flex items-center gap-0.5">
                      Verify <ExternalLink className="w-2.5 h-2.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Certification Detail Modal */}
      <AnimatePresence>
        {activeCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-deep-space/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full max-w-md p-6 sm:p-8 rounded-3xl bg-card-surface border-2 border-electric-cyan/50 shadow-[0_0_50px_rgba(0,212,255,0.4)]"
            >
              <button
                onClick={() => setActiveCert(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/5 text-muted-lavender hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-electric-cyan/20 border border-electric-cyan/40 flex items-center justify-center text-electric-cyan">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono text-data-green font-bold uppercase">
                    Verified Credential
                  </span>
                  <h3 className="font-display font-bold text-lg text-warm-white">
                    {activeCert.title}
                  </h3>
                </div>
              </div>

              <div className="space-y-3 py-4 border-y border-white/10 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-lavender">Issued by:</span>
                  <span className="font-semibold text-warm-white">{activeCert.issuer}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-lavender">Rating / Status:</span>
                  <span className="text-data-green font-bold">{activeCert.rating}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-lavender">Credential Code:</span>
                  <span className="font-mono text-electric-cyan">{activeCert.code}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-lavender">Recipient:</span>
                  <span className="text-warm-white">Chavidi Sravanthi</span>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setActiveCert(null)}
                  className="w-full py-3 rounded-xl font-display font-semibold text-sm bg-gradient-to-r from-electric-cyan to-data-green text-deep-space shadow-lg hover:shadow-electric-cyan/50 transition-all"
                >
                  Close Badge Preview
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certifications;
