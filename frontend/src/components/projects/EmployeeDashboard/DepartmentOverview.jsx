import React, { useState } from 'react';
import { Search, Filter, ShieldCheck, Mail, Phone, ExternalLink, ChevronRight, UserPlus } from 'lucide-react';
import GlassCard from '../../ui/GlassCard';

export const DepartmentOverview = ({ onSelectEmployee, searchTerm }) => {
  const [filterDept, setFilterDept] = useState('All');

  const teamMembers = [
    {
      id: 1,
      name: 'Priya Sharma',
      role: 'Senior Data Analyst',
      department: 'Business Intelligence',
      email: 'priya.sharma@company.com',
      phone: '+91 9876543210',
      joined: 'March 2022',
      location: 'Hyderabad, India',
      skills: ['Python', 'SQL', 'Power BI', 'Tableau', 'Excel'],
      avatar: 'PS',
      status: 'Active',
      score: '4.8 ⭐',
      attendance: '92%',
      empId: 'EMP-BI-8824'
    },
    {
      id: 2,
      name: 'Aarav Patel',
      role: 'BI & ETL Engineer',
      department: 'Data Engineering',
      email: 'aarav.patel@company.com',
      phone: '+91 9811223344',
      joined: 'Jan 2023',
      location: 'Bengaluru, India',
      skills: ['SQL', 'Python', 'Apache Airflow', 'PostgreSQL'],
      avatar: 'AP',
      status: 'Active',
      score: '4.6 ⭐',
      attendance: '95%',
      empId: 'EMP-DE-7712'
    },
    {
      id: 3,
      name: 'Sneha Reddy',
      role: 'Product Data Analyst',
      department: 'Product Analytics',
      email: 'sneha.reddy@company.com',
      phone: '+91 9822334455',
      joined: 'June 2023',
      location: 'Hyderabad, India',
      skills: ['Tableau', 'SQL', 'Python', 'Mixpanel'],
      avatar: 'SR',
      status: 'Active',
      score: '4.7 ⭐',
      attendance: '89%',
      empId: 'EMP-PA-5541'
    },
    {
      id: 4,
      name: 'Vikram Mehta',
      role: 'Data Science Specialist',
      department: 'Machine Learning',
      email: 'vikram.mehta@company.com',
      phone: '+91 9833445566',
      joined: 'Nov 2021',
      location: 'Pune, India',
      skills: ['Python', 'TensorFlow', 'Scikit-Learn', 'AWS'],
      avatar: 'VM',
      status: 'On Leave',
      score: '4.9 ⭐',
      attendance: '94%',
      empId: 'EMP-ML-3301'
    },
    {
      id: 5,
      name: 'Ananya Deshmukh',
      role: 'Operations Analyst',
      department: 'Business Intelligence',
      email: 'ananya.d@company.com',
      phone: '+91 9844556677',
      joined: 'Aug 2023',
      location: 'Mumbai, India',
      skills: ['Excel', 'Power BI', 'SQL', 'DAX'],
      avatar: 'AD',
      status: 'Active',
      score: '4.5 ⭐',
      attendance: '96%',
      empId: 'EMP-BI-9943'
    }
  ];

  const departments = ['All', 'Business Intelligence', 'Data Engineering', 'Product Analytics', 'Machine Learning'];

  const filtered = teamMembers.filter((emp) => {
    const matchesDept = filterDept === 'All' || emp.department === filterDept;
    const matchesSearch = !searchTerm || 
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesDept && matchesSearch;
  });

  return (
    <GlassCard glow="purple" className="p-6 border-cosmic-purple/30">
      {/* Table Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-cosmic-purple/20">
        <div>
          <h3 className="font-display font-bold text-lg text-warm-white">
            Analytics Department Team Directory
          </h3>
          <p className="text-xs font-mono text-muted-lavender">
            {filtered.length} Active team members recorded
          </p>
        </div>

        {/* Filter Badges */}
        <div className="flex flex-wrap items-center gap-2">
          {departments.map((dept) => (
            <button
              key={dept}
              onClick={() => setFilterDept(dept)}
              className={`px-3 py-1 rounded-xl text-xs font-mono transition-all ${
                filterDept === dept
                  ? 'bg-electric-cyan text-deep-space font-bold shadow-[0_0_10px_rgba(0,212,255,0.4)]'
                  : 'bg-deep-space/80 text-muted-lavender hover:text-white border border-white/5'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      {/* Directory Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs font-eyebrow">
          <thead>
            <tr className="border-b border-white/10 text-muted-lavender font-mono text-[11px] uppercase">
              <th className="pb-3">Employee</th>
              <th className="pb-3">Department</th>
              <th className="pb-3">Skills</th>
              <th className="pb-3">Performance</th>
              <th className="pb-3">Attendance</th>
              <th className="pb-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filtered.map((emp) => (
              <tr
                key={emp.id}
                onClick={() => onSelectEmployee(emp)}
                className="hover:bg-white/[0.03] transition-colors cursor-pointer group"
              >
                <td className="py-3.5 pr-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-cosmic-purple/30 border border-cosmic-purple/50 flex items-center justify-center font-display font-bold text-electric-cyan text-xs">
                      {emp.avatar}
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-sm text-warm-white group-hover:text-electric-cyan transition-colors">
                        {emp.name}
                      </h4>
                      <p className="text-[11px] text-muted-lavender">{emp.role}</p>
                    </div>
                  </div>
                </td>

                <td className="py-3.5 pr-3 text-muted-lavender">
                  {emp.department}
                </td>

                <td className="py-3.5 pr-3">
                  <div className="flex flex-wrap gap-1">
                    {emp.skills.slice(0, 3).map((s) => (
                      <span key={s} className="px-2 py-0.5 rounded bg-card-surface border border-white/10 text-[10px] font-mono text-warm-white">
                        {s}
                      </span>
                    ))}
                    {emp.skills.length > 3 && (
                      <span className="text-[10px] text-muted-lavender self-center">
                        +{emp.skills.length - 3}
                      </span>
                    )}
                  </div>
                </td>

                <td className="py-3.5 pr-3 font-mono font-bold text-data-green">
                  {emp.score}
                </td>

                <td className="py-3.5 pr-3 font-mono">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                    parseInt(emp.attendance) > 90
                      ? 'bg-data-green/15 text-data-green border border-data-green/30'
                      : 'bg-amber-400/15 text-amber-400 border border-amber-400/30'
                  }`}>
                    {emp.attendance}
                  </span>
                </td>

                <td className="py-3.5 text-right">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectEmployee(emp);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-deep-space border border-cosmic-purple/40 text-electric-cyan text-xs font-mono hover:border-electric-cyan transition-all"
                  >
                    <span>View</span>
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  );
};

export default DepartmentOverview;
