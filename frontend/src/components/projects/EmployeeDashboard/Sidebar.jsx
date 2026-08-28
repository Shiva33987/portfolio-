import React from 'react';
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  CalendarCheck2, 
  TrendingUp, 
  FileSpreadsheet, 
  Settings, 
  ArrowLeft, 
  Sparkles,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

export const Sidebar = ({ activeTab, setActiveTab, isDark, setIsDark }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: 'Main' },
    { id: 'employees', label: 'Employees', icon: Users, count: 48 },
    { id: 'attendance', label: 'Attendance', icon: CalendarCheck2, badge: '92%' },
    { id: 'performance', label: 'Performance', icon: TrendingUp },
    { id: 'reports', label: 'BI Reports', icon: FileSpreadsheet },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-card-surface/90 border-r border-cosmic-purple/20 flex flex-col justify-between h-screen sticky top-0 backdrop-blur-xl z-30 transition-all">
      {/* Brand Header */}
      <div>
        <div className="p-5 border-b border-cosmic-purple/20">
          <Link
            to="/"
            className="flex items-center gap-2 text-xs font-mono text-electric-cyan hover:text-warm-white transition-colors mb-3"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cosmic-purple to-electric-cyan p-[2px]">
              <div className="w-full h-full rounded-xl bg-deep-space flex items-center justify-center font-display font-bold text-warm-white text-base">
                HR
              </div>
            </div>
            <div>
              <h2 className="font-display font-bold text-sm text-warm-white tracking-wide">
                NexusPulse HR
              </h2>
              <span className="text-[10px] font-mono text-muted-lavender flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-data-green animate-pulse" />
                Enterprise Analytics
              </span>
            </div>
          </div>
        </div>

        {/* Navigation items */}
        <div className="px-3 py-4 space-y-1">
          <p className="px-3 text-[10px] font-mono text-muted-lavender/60 uppercase tracking-widest mb-2">
            Navigation Hub
          </p>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-cosmic-purple/40 to-electric-cyan/20 text-electric-cyan border border-electric-cyan/40 shadow-[0_0_15px_rgba(0,212,255,0.2)]'
                    : 'text-muted-lavender hover:text-warm-white hover:bg-white/5 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-electric-cyan' : 'text-muted-lavender'}`} />
                  <span className="font-eyebrow">{item.label}</span>
                </div>
                {item.badge && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cosmic-purple/30 text-warm-white border border-cosmic-purple/40">
                    {item.badge}
                  </span>
                )}
                {item.count && (
                  <span className="text-[10px] font-mono text-muted-lavender/70">
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Profile Mini Card */}
      <div className="p-4 border-t border-cosmic-purple/20">
        <div className="p-3 rounded-xl bg-deep-space/80 border border-cosmic-purple/30 flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-cosmic-purple/40 border border-cosmic-purple flex items-center justify-center font-display font-bold text-sm text-electric-cyan">
              PS
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-data-green border-2 border-deep-space" />
          </div>
          <div className="overflow-hidden">
            <h4 className="font-display font-bold text-xs text-warm-white truncate">
              Priya Sharma
            </h4>
            <p className="text-[10px] text-muted-lavender truncate font-eyebrow">
              Sr. Data Analyst · BI
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
