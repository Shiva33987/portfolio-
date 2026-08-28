import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { 
  Sparkles, 
  Menu, 
  X, 
  ArrowUpRight, 
  FileText, 
  LayoutDashboard,
  Home
} from 'lucide-react';
import { useScrollProgress } from '../../hooks/useScrollProgress';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar = ({ onOpenResume }) => {
  const { scrollProgress, isScrolled, scrollDirection } = useScrollProgress();
  const [activeSection, setActiveSection] = useState('about');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isDashboardPage = location.pathname.includes('/employee-dashboard');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => sections.forEach((section) => observer.unobserve(section));
  }, [location.pathname]);

  const scrollToSection = (e, href) => {
    setMobileMenuOpen(false);
    if (isDashboardPage) return; // Regular navigation on other pages
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isHidden = scrollDirection === 'down' && isScrolled && !mobileMenuOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isHidden ? '-translate-y-full' : 'translate-y-0'
        } ${isScrolled ? 'glass-nav shadow-lg shadow-deep-space/50' : 'bg-transparent'}`}
      >
        {/* Scroll Progress Bar */}
        <div
          className="h-[2.5px] bg-gradient-to-r from-cosmic-purple via-electric-cyan to-data-green transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo / Brand Monogram */}
          <Link
            to="/"
            className="flex items-center gap-3 group focus:outline-none"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="relative w-11 h-11 rounded-xl bg-card-surface border border-cosmic-purple/40 flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:border-electric-cyan group-hover:shadow-[0_0_20px_rgba(0,212,255,0.4)]">
              <div className="absolute inset-0 bg-gradient-to-tr from-cosmic-purple/30 to-electric-cyan/20 opacity-70 group-hover:opacity-100 transition-opacity" />
              <span className="relative font-display font-black text-xl text-warm-white tracking-wider group-hover:text-electric-cyan transition-colors">
                SC
              </span>
              <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 rounded-full bg-data-green shadow-[0_0_8px_#39FF9A]" />
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-display font-bold text-sm text-warm-white tracking-wide group-hover:text-electric-cyan transition-colors">
                Sravanthi Chavidi
              </span>
              <span className="font-mono text-[11px] text-muted-lavender flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-data-green animate-pulse" />
                Data Analyst
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          {!isDashboardPage ? (
            <nav className="hidden md:flex items-center gap-1 lg:gap-2 px-3 py-1.5 rounded-full bg-card-surface/70 border border-cosmic-purple/20 backdrop-blur-md">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace('#', '');
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'text-white'
                        : 'text-muted-lavender hover:text-warm-white hover:bg-white/5'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeNavTab"
                        className="absolute inset-0 bg-gradient-to-r from-cosmic-purple to-stellar-violet rounded-full -z-10 shadow-[0_0_15px_rgba(108,61,232,0.5)]"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    {link.name}
                  </a>
                );
              })}
            </nav>
          ) : (
            <nav className="hidden md:flex items-center gap-3">
              <Link
                to="/"
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-muted-lavender hover:text-warm-white bg-card-surface/60 border border-cosmic-purple/20 hover:border-electric-cyan transition-all"
              >
                <Home className="w-4 h-4 text-electric-cyan" />
                Back to Main Portfolio
              </Link>
            </nav>
          )}

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs lg:text-sm font-medium text-warm-white bg-card-surface/80 border border-cosmic-purple/40 hover:border-electric-cyan hover:shadow-[0_0_15px_rgba(0,212,255,0.3)] transition-all active:scale-95"
            >
              <FileText className="w-4 h-4 text-electric-cyan" />
              Resume
            </button>

            <Link
              to="/projects/employee-dashboard"
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs lg:text-sm font-medium text-warm-white bg-cosmic-purple/20 border border-cosmic-purple/50 hover:border-data-green hover:shadow-[0_0_15px_rgba(57,255,154,0.3)] transition-all active:scale-95"
            >
              <LayoutDashboard className="w-4 h-4 text-data-green" />
              Live Dashboard
            </Link>

            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, '#contact')}
              className="relative group inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs lg:text-sm font-semibold text-deep-space bg-gradient-to-r from-electric-cyan via-[#5ce1e6] to-data-green hover:shadow-[0_0_25px_rgba(0,212,255,0.6)] transition-all transform hover:scale-[1.03] active:scale-95"
            >
              <span>Hire Me</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenResume}
              className="p-2 rounded-xl bg-card-surface border border-cosmic-purple/30 text-warm-white"
              aria-label="View Resume"
            >
              <FileText className="w-4 h-4 text-electric-cyan" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-card-surface border border-cosmic-purple/30 text-warm-white hover:text-electric-cyan focus:outline-none"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-20 z-40 bg-deep-space/95 backdrop-blur-2xl border-b border-cosmic-purple/30 p-6 md:hidden shadow-2xl"
          >
            <div className="flex flex-col gap-3">
              {!isDashboardPage ? (
                navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="flex items-center justify-between px-4 py-3 rounded-xl bg-card-surface/60 border border-cosmic-purple/20 text-warm-white hover:text-electric-cyan hover:border-electric-cyan transition-all"
                  >
                    <span className="font-display font-medium text-base">{link.name}</span>
                    <span className="text-xs font-mono text-muted-lavender">// view</span>
                  </a>
                ))
              ) : (
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl bg-card-surface/60 border border-cosmic-purple/20 text-warm-white"
                >
                  <Home className="w-4 h-4 text-electric-cyan" />
                  Main Portfolio
                </Link>
              )}

              <div className="pt-3 flex flex-col gap-2.5">
                <Link
                  to="/projects/employee-dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold bg-cosmic-purple/30 border border-cosmic-purple text-warm-white"
                >
                  <LayoutDashboard className="w-4 h-4 text-data-green" />
                  Open Employee Dashboard
                </Link>
                <a
                  href="#contact"
                  onClick={(e) => scrollToSection(e, '#contact')}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold bg-gradient-to-r from-electric-cyan to-data-green text-deep-space shadow-[0_0_20px_rgba(0,212,255,0.4)]"
                >
                  <span>Hire Me</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
