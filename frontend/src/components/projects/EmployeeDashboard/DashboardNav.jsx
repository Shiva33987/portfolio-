import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  Moon, 
  Sun, 
  Calendar, 
  Filter, 
  Check, 
  Sparkles,
  Download
} from 'lucide-react';

export const DashboardNav = ({ searchTerm, setSearchTerm, isDark, setIsDark }) => {
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { title: 'Performance Review Approved', time: '10m ago', unread: true },
    { title: 'Monthly Attendance Heatmap Synchronized', time: '1h ago', unread: true },
    { title: 'Q3 KPI Target Achieved (94.2%)', time: 'Yesterday', unread: false },
  ];

  return (
    <header className="px-6 py-4 border-b border-cosmic-purple/20 bg-card-surface/40 backdrop-blur-xl flex flex-wrap items-center justify-between gap-4 sticky top-0 z-20">
      {/* Left: Greeting & Date */}
      <div>
        <h1 className="font-display font-bold text-xl sm:text-2xl text-warm-white flex items-center gap-2">
          Good Morning, Priya <span className="inline-block animate-bounce">👋</span>
        </h1>
        <p className="text-xs text-muted-lavender font-mono flex items-center gap-2 mt-0.5">
          <Calendar className="w-3.5 h-3.5 text-electric-cyan" />
          <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })}</span>
          <span className="text-white/20">|</span>
          <span className="text-data-green font-semibold">Live System Online</span>
        </p>
      </div>

      {/* Right: Search & Actions */}
      <div className="flex items-center gap-3">
        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-muted-lavender absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search metric, KPI, teammate..."
            className="w-48 sm:w-64 pl-9 pr-4 py-2 rounded-xl bg-deep-space/80 border border-cosmic-purple/30 text-xs text-warm-white placeholder-muted-lavender/50 focus:outline-none focus:border-electric-cyan focus:ring-1 focus:ring-electric-cyan transition-all"
          />
        </div>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2.5 rounded-xl bg-deep-space/80 border border-cosmic-purple/30 text-muted-lavender hover:text-electric-cyan hover:border-electric-cyan transition-all"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-electric-cyan shadow-[0_0_8px_#00D4FF]" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 p-3 rounded-2xl bg-card-surface border border-cosmic-purple/50 shadow-2xl z-50">
              <div className="flex items-center justify-between pb-2 border-b border-white/10 mb-2">
                <span className="text-xs font-display font-bold text-warm-white">Notifications</span>
                <span className="text-[10px] font-mono text-electric-cyan">2 New</span>
              </div>
              <div className="space-y-1.5">
                {notifications.map((n, i) => (
                  <div key={i} className="p-2 rounded-lg bg-deep-space/60 text-xs hover:bg-cosmic-purple/20 transition-colors cursor-pointer">
                    <p className="text-warm-white font-medium">{n.title}</p>
                    <span className="text-[10px] text-muted-lavender font-mono">{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Theme Toggle (Dark Cosmos / Light Starry Mode) */}
        <button
          onClick={() => setIsDark(!isDark)}
          className="p-2.5 rounded-xl bg-deep-space/80 border border-cosmic-purple/30 text-muted-lavender hover:text-electric-cyan hover:border-electric-cyan transition-all"
          title={isDark ? 'Switch to Bright Cosmos' : 'Switch to Dark Cosmos'}
        >
          {isDark ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-electric-cyan" />}
        </button>
      </div>
    </header>
  );
};

export default DashboardNav;
