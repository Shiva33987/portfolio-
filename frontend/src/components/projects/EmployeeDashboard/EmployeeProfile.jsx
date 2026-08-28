import React from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Briefcase, 
  ShieldCheck, 
  Sparkles, 
  Building2, 
  Award,
  ExternalLink
} from 'lucide-react';
import GlassCard from '../../ui/GlassCard';

export const EmployeeProfile = ({ employee }) => {
  const defaultEmp = {
    name: "Priya Sharma",
    role: "Senior Data Analyst",
    department: "Business Intelligence",
    email: "priya.sharma@company.com",
    phone: "+91 9876543210",
    joined: "March 2022",
    location: "Hyderabad, India",
    skills: ["Python", "SQL", "Power BI", "Tableau", "Excel"],
    avatar: "PS",
    status: "active",
    empId: "EMP-BI-8824"
  };

  const emp = employee || defaultEmp;

  return (
    <GlassCard glow="purple" className="p-6 sm:p-7 border-cosmic-purple/30 relative overflow-hidden">
      {/* Background gradient decorative glow */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-cosmic-purple/15 rounded-full filter blur-[50px] pointer-events-none" />

      {/* Header with Avatar and Basic Info */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
        <div className="relative shrink-0">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-cosmic-purple via-stellar-violet to-electric-cyan p-[2px] shadow-[0_0_20px_rgba(108,61,232,0.4)]">
            <div className="w-full h-full rounded-2xl bg-card-surface flex items-center justify-center font-display font-black text-2xl text-electric-cyan">
              {emp.avatar}
            </div>
          </div>
          <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-deep-space border-2 border-data-green flex items-center justify-center">
            <span className="w-2 h-2 rounded-full bg-data-green animate-pulse" />
          </span>
        </div>

        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-warm-white">
              {emp.name}
            </h2>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-data-green/15 text-data-green border border-data-green/30">
              Active Member
            </span>
          </div>
          <p className="text-sm font-mono text-electric-cyan font-medium">
            {emp.role}
          </p>
          <div className="flex items-center gap-2 text-xs text-muted-lavender font-eyebrow mt-1">
            <Building2 className="w-3.5 h-3.5 text-stellar-violet" />
            <span>{emp.department}</span>
            <span>•</span>
            <span className="font-mono text-[11px] text-muted-lavender/70">{emp.empId}</span>
          </div>
        </div>
      </div>

      {/* Contact & Meta Details Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 p-4 rounded-xl bg-deep-space/60 border border-white/5 text-xs">
        <div className="flex items-center gap-2.5 text-muted-lavender">
          <Mail className="w-4 h-4 text-electric-cyan shrink-0" />
          <a href={`mailto:${emp.email}`} className="text-warm-white hover:text-electric-cyan truncate">
            {emp.email}
          </a>
        </div>
        <div className="flex items-center gap-2.5 text-muted-lavender">
          <Phone className="w-4 h-4 text-data-green shrink-0" />
          <span className="text-warm-white">{emp.phone}</span>
        </div>
        <div className="flex items-center gap-2.5 text-muted-lavender">
          <Calendar className="w-4 h-4 text-stellar-violet shrink-0" />
          <span>Joined <strong className="text-warm-white">{emp.joined}</strong></span>
        </div>
        <div className="flex items-center gap-2.5 text-muted-lavender">
          <MapPin className="w-4 h-4 text-cosmic-purple shrink-0" />
          <span className="text-warm-white">{emp.location}</span>
        </div>
      </div>

      {/* Skill Badges */}
      <div>
        <p className="text-[11px] font-mono uppercase tracking-wider text-muted-lavender mb-2.5 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-electric-cyan" />
          <span>Verified Competencies</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {emp.skills.map((skill) => (
            <span
              key={skill}
              className="px-3 py-1 rounded-lg text-xs font-mono bg-cosmic-purple/20 border border-cosmic-purple/40 text-warm-white hover:border-electric-cyan hover:shadow-[0_0_10px_rgba(0,212,255,0.3)] transition-all"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </GlassCard>
  );
};

export default EmployeeProfile;
