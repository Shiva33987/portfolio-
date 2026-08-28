import { ArrowUp, Mail, Heart, Sparkles, Phone, MapPin } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from '../ui/SocialIcons';

export const Footer = ({ onOpenResume }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-cosmic-purple/20 bg-deep-space/90 backdrop-blur-xl z-10 overflow-hidden">
      {/* Background glow strip */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-electric-cyan to-transparent opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand & Bio */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-card-surface border border-cosmic-purple/50 flex items-center justify-center text-warm-white font-display font-black text-lg">
                SC
              </div>
              <span className="font-display font-bold text-xl text-warm-white tracking-wide">
                Chavidi Sravanthi
              </span>
            </div>
            <p className="text-muted-lavender text-sm max-w-md leading-relaxed">
              Aspiring Data Analyst passionate about turning raw enterprise data into predictive insights, automated business intelligence dashboards, and strategic growth drivers.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-data-green">
              <span className="w-2 h-2 rounded-full bg-data-green animate-pulse" />
              Available for Data Analyst & BI Roles / Internships (2025–2026)
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-display font-semibold text-sm text-warm-white tracking-wider uppercase">
              // Navigation
            </h4>
            <ul className="space-y-2 text-sm text-muted-lavender">
              <li>
                <a href="#about" className="hover:text-electric-cyan transition-colors">About & Stats</a>
              </li>
              <li>
                <a href="#skills" className="hover:text-electric-cyan transition-colors">Core Skills & Orbit</a>
              </li>
              <li>
                <a href="#projects" className="hover:text-electric-cyan transition-colors">Featured Projects</a>
              </li>
              <li>
                <a href="#experience" className="hover:text-electric-cyan transition-colors">Work Experience</a>
              </li>
              <li>
                <a href="#certifications" className="hover:text-electric-cyan transition-colors">Certifications</a>
              </li>
              <li>
                <button onClick={onOpenResume} className="hover:text-electric-cyan text-left transition-colors">Interactive Resume</button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="font-display font-semibold text-sm text-warm-white tracking-wider uppercase">
              // Direct Connect
            </h4>
            <ul className="space-y-2.5 text-sm text-muted-lavender">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-electric-cyan shrink-0" />
                <a href="mailto:chavidisravanthi@gmail.com" className="hover:text-warm-white truncate transition-colors">
                  chavidisravanthi@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-data-green shrink-0" />
                <a href="tel:+918019606556" className="hover:text-warm-white transition-colors">
                  +91 8019606556
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-stellar-violet shrink-0" />
                <span>Banaganapalli, Nandyal, AP, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom divider & socials */}
        <div className="pt-8 border-t border-cosmic-purple/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-lavender/80 font-mono text-center sm:text-left">
            © {new Date().getFullYear()} Chavidi Sravanthi. Crafted with React, Tailwind & Cosmic Glassmorphism.
          </p>

          <div className="flex items-center gap-3">
            <a
              href="https://linkedin.com/in/chavidi-sravanthi"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-card-surface border border-cosmic-purple/30 text-muted-lavender hover:text-electric-cyan hover:border-electric-cyan transition-all"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/chavidisravanthi"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-card-surface border border-cosmic-purple/30 text-muted-lavender hover:text-electric-cyan hover:border-electric-cyan transition-all"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href="mailto:chavidisravanthi@gmail.com"
              className="p-2 rounded-xl bg-card-surface border border-cosmic-purple/30 text-muted-lavender hover:text-electric-cyan hover:border-electric-cyan transition-all"
              aria-label="Send Email"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-cosmic-purple/20 border border-cosmic-purple/50 text-warm-white hover:bg-cosmic-purple hover:text-white transition-all ml-2"
              aria-label="Back to Top"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
