import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle2, 
  FileText, 
  Sparkles, 
  Copy, 
  Check 
} from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../ui/SocialIcons';
import GlassCard from '../ui/GlassCard';
import ScrollReveal from '../ui/ScrollReveal';

export const Contact = ({ onOpenResume }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'Full-time Data Analyst',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Particle celebratory burst
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00D4FF', '#6C3DE8', '#39FF9A', '#9B5DE5'],
      });
    }, 900);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText('chavidisravanthi@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      {/* Section Header */}
      <ScrollReveal direction="up" className="text-center mb-16">
        <span className="font-mono text-xs md:text-sm text-electric-cyan tracking-widest uppercase mb-2 inline-block">
          // 06. Initiate Contact
        </span>
        <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-warm-white tracking-tight">
          Let's Build <span className="text-gradient-purple-cyan">Data-Driven Value</span>
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-cosmic-purple to-data-green mx-auto mt-4 rounded-full" />
        <p className="text-muted-lavender text-sm sm:text-base max-w-xl mx-auto mt-4 font-normal">
          Open to entry-level Data Analyst, BI, and Analytics Engineering opportunities. Let's turn your company's data into strategic decisions.
        </p>
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Details & Quick Action Cards */}
        <div className="lg:col-span-5 space-y-5">
          <ScrollReveal direction="left" delay={0.1}>
            <GlassCard glow="purple" className="p-6 sm:p-8 border-cosmic-purple/40 space-y-6">
              <h3 className="font-display font-bold text-xl text-warm-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-electric-cyan" />
                <span>Contact Channels</span>
              </h3>

              <div className="space-y-4">
                {/* Email item with copy button */}
                <div className="p-4 rounded-xl bg-card-surface/80 border border-cosmic-purple/30 flex items-center justify-between group hover:border-electric-cyan transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-electric-cyan/15 border border-electric-cyan/30 flex items-center justify-center text-electric-cyan">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-lavender font-mono">Email Address</p>
                      <a href="mailto:chavidisravanthi@gmail.com" className="text-sm font-semibold text-warm-white hover:text-electric-cyan transition-colors">
                        chavidisravanthi@gmail.com
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={copyToClipboard}
                    className="p-2 rounded-lg bg-white/5 hover:bg-electric-cyan/20 text-muted-lavender hover:text-electric-cyan transition-all"
                    title="Copy email to clipboard"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-data-green" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Phone number */}
                <div className="p-4 rounded-xl bg-card-surface/80 border border-cosmic-purple/30 flex items-center gap-3 hover:border-data-green transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-data-green/15 border border-data-green/30 flex items-center justify-center text-data-green">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-lavender font-mono">Phone / WhatsApp</p>
                    <a href="tel:+918019606556" className="text-sm font-semibold text-warm-white hover:text-data-green transition-colors">
                      +91 8019606556
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="p-4 rounded-xl bg-card-surface/80 border border-cosmic-purple/30 flex items-center gap-3 hover:border-stellar-violet transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-stellar-violet/15 border border-stellar-violet/30 flex items-center justify-center text-stellar-violet">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-lavender font-mono">Location</p>
                    <p className="text-sm font-semibold text-warm-white">
                      Banaganapalli, Nandyal District, AP, India
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Link Cards */}
              <div className="pt-2 grid grid-cols-3 gap-3">
                <a
                  href="https://linkedin.com/in/chavidi-sravanthi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center p-3 rounded-xl bg-card-surface/60 border border-cosmic-purple/30 hover:border-electric-cyan hover:shadow-[0_0_15px_rgba(0,212,255,0.3)] transition-all group"
                >
                  <LinkedinIcon className="w-5 h-5 text-muted-lavender group-hover:text-electric-cyan mb-1 transition-colors" />
                  <span className="text-xs font-medium text-warm-white">LinkedIn</span>
                </a>
                <a
                  href="https://github.com/chavidisravanthi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center p-3 rounded-xl bg-card-surface/60 border border-cosmic-purple/30 hover:border-electric-cyan hover:shadow-[0_0_15px_rgba(0,212,255,0.3)] transition-all group"
                >
                  <GithubIcon className="w-5 h-5 text-muted-lavender group-hover:text-electric-cyan mb-1 transition-colors" />
                  <span className="text-xs font-medium text-warm-white">GitHub</span>
                </a>
                <button
                  onClick={onOpenResume}
                  className="flex flex-col items-center justify-center p-3 rounded-xl bg-card-surface/60 border border-cosmic-purple/30 hover:border-data-green hover:shadow-[0_0_15px_rgba(57,255,154,0.3)] transition-all group"
                >
                  <FileText className="w-5 h-5 text-muted-lavender group-hover:text-data-green mb-1 transition-colors" />
                  <span className="text-xs font-medium text-warm-white">Resume</span>
                </button>
              </div>
            </GlassCard>
          </ScrollReveal>
        </div>

        {/* Right Column: Interactive Glassmorphic Contact Form */}
        <div className="lg:col-span-7">
          <ScrollReveal direction="right" delay={0.2}>
            <GlassCard glow="cyan" className="p-6 sm:p-10 border-electric-cyan/30 relative overflow-hidden">
              <h3 className="font-display font-bold text-2xl text-warm-white mb-2">
                Send a Direct Dispatch
              </h3>
              <p className="text-muted-lavender text-sm mb-8">
                Have a query or job opportunity? Drop a message below and I will respond within 24 hours.
              </p>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 flex flex-col items-center text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-2xl bg-data-green/20 border border-data-green/50 flex items-center justify-center text-data-green shadow-[0_0_30px_rgba(57,255,154,0.4)]">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h4 className="font-display font-bold text-2xl text-warm-white">
                    Message Dispatched Successfully!
                  </h4>
                  <p className="text-muted-lavender text-sm max-w-sm">
                    Thank you, <strong className="text-warm-white">{formData.name}</strong>. I've received your note and will be in touch shortly.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: '', email: '', role: 'Full-time Data Analyst', message: '' });
                    }}
                    className="mt-4 px-6 py-2.5 rounded-xl text-xs font-mono font-bold bg-card-surface border border-cosmic-purple text-electric-cyan hover:border-electric-cyan transition-all"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name field */}
                    <div className="space-y-2">
                      <label className="text-xs font-mono text-muted-lavender uppercase tracking-wider">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Maya Chen"
                        className="w-full px-4 py-3.5 rounded-xl bg-card-surface/90 border border-cosmic-purple/30 text-warm-white placeholder-muted-lavender/40 text-sm focus:outline-none focus:border-electric-cyan focus:ring-1 focus:ring-electric-cyan transition-all"
                      />
                    </div>

                    {/* Email field */}
                    <div className="space-y-2">
                      <label className="text-xs font-mono text-muted-lavender uppercase tracking-wider">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@company.com"
                        className="w-full px-4 py-3.5 rounded-xl bg-card-surface/90 border border-cosmic-purple/30 text-warm-white placeholder-muted-lavender/40 text-sm focus:outline-none focus:border-electric-cyan focus:ring-1 focus:ring-electric-cyan transition-all"
                      />
                    </div>
                  </div>

                  {/* Opportunity Type Select */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-muted-lavender uppercase tracking-wider">
                      Engagement Category
                    </label>
                    <select
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-card-surface border border-cosmic-purple/30 text-warm-white text-sm focus:outline-none focus:border-electric-cyan transition-all"
                    >
                      <option value="Full-time Data Analyst" className="bg-deep-space">Full-time Data Analyst Role</option>
                      <option value="Data Analytics Internship" className="bg-deep-space">Data Analytics Internship</option>
                      <option value="Business Intelligence Project" className="bg-deep-space">Business Intelligence Project</option>
                      <option value="General Collaboration / Networking" className="bg-deep-space">General Collaboration / Networking</option>
                    </select>
                  </div>

                  {/* Message Field */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-muted-lavender uppercase tracking-wider">
                      Message / Project Details *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share details about the role or requirements..."
                      className="w-full px-4 py-3.5 rounded-xl bg-card-surface/90 border border-cosmic-purple/30 text-warm-white placeholder-muted-lavender/40 text-sm focus:outline-none focus:border-electric-cyan focus:ring-1 focus:ring-electric-cyan transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl font-display font-bold text-base text-deep-space bg-gradient-to-r from-electric-cyan via-[#5ce1e6] to-data-green shadow-[0_0_30px_rgba(0,212,255,0.4)] hover:shadow-[0_0_45px_rgba(0,212,255,0.7)] transition-all transform hover:scale-[1.01] active:scale-98 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="inline-flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-deep-space border-t-transparent rounded-full animate-spin" />
                        Transmitting...
                      </span>
                    ) : (
                      <>
                        <span>Transmit Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </GlassCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
