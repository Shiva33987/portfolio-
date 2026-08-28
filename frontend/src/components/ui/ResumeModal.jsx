import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Download, 
  Printer, 
  Mail, 
  Phone, 
  MapPin, 
  GraduationCap, 
  Briefcase, 
  Award, 
  FileCode2, 
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './SocialIcons';

export const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-deep-space/85 backdrop-blur-xl overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-card-surface border-2 border-cosmic-purple/50 rounded-3xl shadow-[0_0_60px_rgba(108,61,232,0.4)] flex flex-col overflow-hidden text-warm-white my-auto"
        >
          {/* Top Bar with actions */}
          <div className="p-4 sm:p-5 border-b border-cosmic-purple/30 bg-deep-space/70 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-data-green animate-pulse" />
              <span className="font-mono text-xs text-electric-cyan font-bold">
                CHIVIDI_SRAVANTHI_RESUME.PDF
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-card-surface border border-cosmic-purple/40 text-warm-white text-xs font-mono hover:border-electric-cyan hover:text-electric-cyan transition-colors"
                title="Print or Save as PDF"
              >
                <Printer className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Print / Save PDF</span>
              </button>

              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-white/5 text-muted-lavender hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close Resume Preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Scrollable Resume Sheet */}
          <div className="p-6 sm:p-10 overflow-y-auto space-y-8 bg-[#0D0D24] font-body text-sm text-[#E0DCF5]">
            {/* Header / Identity */}
            <div className="text-center pb-6 border-b border-cosmic-purple/30 space-y-2">
              <h1 className="font-display font-black text-2xl sm:text-3xl text-warm-white tracking-wide uppercase">
                Chavidi Sravanthi
              </h1>
              <p className="font-mono text-sm text-electric-cyan font-semibold">
                Aspiring Data Analyst | Python, SQL & Business Intelligence Specialist
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-muted-lavender font-mono pt-2">
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-electric-cyan" /> chavidisravanthi@gmail.com
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-data-green" /> +91 8019606556
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-stellar-violet" /> Banaganapalli, Nandyal, AP
                </span>
              </div>
              <div className="flex justify-center gap-3 pt-1 text-xs font-mono text-electric-cyan">
                <a href="https://linkedin.com/in/chavidi-sravanthi" target="_blank" rel="noreferrer" className="hover:underline">
                  linkedin.com/in/chavidi-sravanthi
                </a>
                <span>|</span>
                <a href="https://github.com/chavidisravanthi" target="_blank" rel="noreferrer" className="hover:underline">
                  github.com/chavidisravanthi
                </a>
              </div>
            </div>

            {/* Executive Summary */}
            <div className="space-y-2">
              <h2 className="font-display font-bold text-sm uppercase tracking-wider text-electric-cyan border-b border-electric-cyan/20 pb-1">
                // Executive Summary
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-muted-lavender">
                Detail-oriented and mathematically adept Data Analyst with proven experience in exploratory data analysis (EDA), data cleaning, relational querying (SQL/MySQL), and executive dashboard authoring in Power BI and Advanced Excel. Proven record of analyzing 10,000+ records and reducing reporting turnaround by 25%. Currently maintaining an 8.66 CGPA in B.Sc Computer Science at Malla Reddy University.
              </p>
            </div>

            {/* Technical Stack Matrix */}
            <div className="space-y-2">
              <h2 className="font-display font-bold text-sm uppercase tracking-wider text-electric-cyan border-b border-electric-cyan/20 pb-1">
                // Technical Competencies
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                <p><strong className="text-warm-white">Languages:</strong> Python (Pandas, NumPy, Matplotlib, Seaborn), SQL, Basic R</p>
                <p><strong className="text-warm-white">Databases:</strong> MySQL, PostgreSQL, Relational Schema Normalization</p>
                <p><strong className="text-warm-white">BI & Visualization:</strong> Power BI, DAX Modeling, Tableau, Advanced Excel, Google Sheets</p>
                <p><strong className="text-warm-white">Analytics Core:</strong> EDA, ETL Pipelines, Hypothesis Testing, Outlier Detection, Regression</p>
              </div>
            </div>

            {/* Professional Experience */}
            <div className="space-y-4">
              <h2 className="font-display font-bold text-sm uppercase tracking-wider text-electric-cyan border-b border-electric-cyan/20 pb-1">
                // Internship Experience
              </h2>

              <div className="space-y-1.5">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-display font-bold text-sm text-warm-white">
                    Data Science & Analytics Intern — <span className="text-electric-cyan">Future Interns</span>
                  </h3>
                  <span className="text-xs font-mono text-muted-lavender">2024 | Remote</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-xs text-muted-lavender leading-relaxed">
                  <li>Conducted extensive exploratory data analysis (EDA) across multi-variable commercial datasets using Python & Pandas.</li>
                  <li>Rectified 15%+ data discrepancies, null anomalies, and outliers, ensuring statistical integrity.</li>
                  <li>Automated report synthesis via Seaborn/Matplotlib, saving 25% of manual dashboard preparation time.</li>
                </ul>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-display font-bold text-sm text-warm-white">
                    Data Analytics Intern — <span className="text-stellar-violet">Novoditha InfoTech</span>
                  </h3>
                  <span className="text-xs font-mono text-muted-lavender">2023 | Hyderabad, India</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-xs text-muted-lavender leading-relaxed">
                  <li>Engineered robust ETL workflows connecting MySQL databases to Power BI dashboards.</li>
                  <li>Authored interactive DAX metrics for KPI reporting, reducing insight turnaround by 20%.</li>
                  <li>Collaborated directly with product and operations teams to translate requirements into visual dashboards.</li>
                </ul>
              </div>
            </div>

            {/* Key Featured Projects */}
            <div className="space-y-3">
              <h2 className="font-display font-bold text-sm uppercase tracking-wider text-electric-cyan border-b border-electric-cyan/20 pb-1">
                // Selected Projects
              </h2>

              <div className="space-y-1 text-xs">
                <h3 className="font-display font-bold text-warm-white">
                  Employee Management Dashboard <span className="text-muted-lavender font-normal">(React, Recharts, Tailwind CSS)</span>
                </h3>
                <p className="text-muted-lavender">
                  Full interactive HR analytics dashboard featuring attendance heatmap calendar, Recharts performance trajectory lines, 6-axis radar competency mapping, and employee directory.
                </p>
              </div>

              <div className="space-y-1 text-xs">
                <h3 className="font-display font-bold text-warm-white">
                  Customer Data Insights & Retention <span className="text-muted-lavender font-normal">(Python, Pandas, SQL)</span>
                </h3>
                <p className="text-muted-lavender">
                  Analyzed 10,000+ consumer records with automated cleaning pipelines, clustering high-value customer personas.
                </p>
              </div>
            </div>

            {/* Education & Certifications */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="space-y-2">
                <h2 className="font-display font-bold text-sm uppercase tracking-wider text-electric-cyan border-b border-electric-cyan/20 pb-1">
                  // Education
                </h2>
                <p className="text-xs font-display font-bold text-warm-white">
                  B.Sc in Computer Science (2023–2026)
                </p>
                <p className="text-xs text-muted-lavender">
                  Malla Reddy University, Hyderabad
                </p>
                <p className="text-xs font-mono text-data-green font-semibold">
                  CGPA: 8.66 / 10.0
                </p>
              </div>

              <div className="space-y-2">
                <h2 className="font-display font-bold text-sm uppercase tracking-wider text-electric-cyan border-b border-electric-cyan/20 pb-1">
                  // Certifications
                </h2>
                <ul className="text-xs text-muted-lavender space-y-1 font-mono">
                  <li>• Cambridge B2 English (C1 Level)</li>
                  <li>• Python Pro — Infosys Springboard</li>
                  <li>• Data Science — Cisco Academy</li>
                  <li>• Young Professional — TCS iON</li>
                  <li>• AI Foundations — HP LIFE</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Footer Actions */}
          <div className="p-4 bg-deep-space border-t border-cosmic-purple/30 flex items-center justify-between">
            <span className="text-[11px] font-mono text-muted-lavender">
              Verified Candidate Profile
            </span>
            <button
              onClick={handlePrint}
              className="px-5 py-2 rounded-xl font-display font-bold text-xs bg-gradient-to-r from-electric-cyan to-data-green text-deep-space shadow-lg hover:shadow-electric-cyan/40 transition-all"
            >
              Download PDF Version
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ResumeModal;
