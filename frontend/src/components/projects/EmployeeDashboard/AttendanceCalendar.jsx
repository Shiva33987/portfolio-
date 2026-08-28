import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar as CalendarIcon, CheckCircle2, XCircle, AlertCircle, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import GlassCard from '../../ui/GlassCard';

export const AttendanceCalendar = () => {
  const [selectedDay, setSelectedDay] = useState(null);
  const [currentMonth, setCurrentMonth] = useState('October 2024');

  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  // 31 days calendar generation for October
  // Day status logic:
  // Weekends: Sat, Sun -> 'weekend'
  // Present: majority -> 'present'
  // Absent: Oct 10, 24 -> 'absent'
  // Leave: Oct 15, 29 -> 'leave'
  // WFH: Oct 4, 18 -> 'wfh'
  const calendarDays = [
    // Offset for Tuesday start (1 empty for Mon if starting on Tue)
    { day: '', status: 'empty' },
    ...Array.from({ length: 31 }, (_, i) => {
      const dayNum = i + 1;
      const dayOfWeekIndex = (dayNum) % 7; // simplified day offset
      
      let status = 'present';
      let hours = '8.5 hrs';
      let note = 'On-site Office (9:00 AM - 5:30 PM)';

      if (dayOfWeekIndex === 5 || dayOfWeekIndex === 6) {
        status = 'weekend';
        hours = 'Off';
        note = 'Official Weekend';
      } else if (dayNum === 10 || dayNum === 24) {
        status = 'absent';
        hours = '0 hrs';
        note = 'Unscheduled Absence';
      } else if (dayNum === 15 || dayNum === 29) {
        status = 'leave';
        hours = '0 hrs';
        note = 'Approved Casual Leave';
      } else if (dayNum === 4 || dayNum === 18) {
        status = 'wfh';
        hours = '9.0 hrs';
        note = 'Work From Home (Remote)';
      }

      return {
        day: dayNum,
        status,
        hours,
        note,
      };
    })
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'present':
        return 'bg-[#39FF9A]/80 text-deep-space hover:bg-[#39FF9A] shadow-[0_0_8px_rgba(57,255,154,0.4)]';
      case 'absent':
        return 'bg-[#FF4757]/80 text-white hover:bg-[#FF4757] shadow-[0_0_8px_rgba(255,71,87,0.4)]';
      case 'leave':
        return 'bg-[#FFD32A]/80 text-deep-space hover:bg-[#FFD32A] shadow-[0_0_8px_rgba(255,211,42,0.4)]';
      case 'wfh':
        return 'bg-[#00D4FF]/80 text-deep-space hover:bg-[#00D4FF] shadow-[0_0_8px_rgba(0,212,255,0.4)]';
      case 'weekend':
        return 'bg-[#1A1A3E] text-muted-lavender/50 border border-white/5';
      default:
        return 'bg-transparent';
    }
  };

  return (
    <GlassCard glow="green" className="p-6 sm:p-7 border-cosmic-purple/30 relative">
      {/* Header with Month Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-cosmic-purple/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-data-green/15 border border-data-green/40 flex items-center justify-center text-data-green">
            <CalendarIcon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display font-bold text-lg text-warm-white">
              Monthly Attendance Tracker
            </h3>
            <p className="text-xs font-mono text-muted-lavender">
              Live Heatmap & Clock Logs
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-deep-space/80 border border-cosmic-purple/30 rounded-xl p-1">
          <button
            className="p-1.5 rounded-lg text-muted-lavender hover:text-white hover:bg-white/5 transition-colors"
            title="Previous Month"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="font-mono text-xs font-semibold text-warm-white px-2">
            {currentMonth}
          </span>
          <button
            className="p-1.5 rounded-lg text-muted-lavender hover:text-white hover:bg-white/5 transition-colors"
            title="Next Month"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Heatmap Legend */}
      <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-4 text-[11px] font-mono">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-[#39FF9A]" />
          <span className="text-muted-lavender">Present (20)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-[#00D4FF]" />
          <span className="text-muted-lavender">WFH (2)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-[#FF4757]" />
          <span className="text-muted-lavender">Absent (2)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-[#FFD32A]" />
          <span className="text-muted-lavender">Leave (2)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-[#1A1A3E] border border-white/10" />
          <span className="text-muted-lavender">Weekend (8)</span>
        </div>
      </div>

      {/* Days of Week Header */}
      <div className="grid grid-cols-7 gap-2 mb-2 text-center">
        {daysOfWeek.map((day) => (
          <span key={day} className="text-xs font-mono font-semibold text-muted-lavender">
            {day}
          </span>
        ))}
      </div>

      {/* Calendar Days Grid */}
      <div className="grid grid-cols-7 gap-2">
        {calendarDays.map((item, index) => {
          if (item.status === 'empty') {
            return <div key={`empty-${index}`} className="h-10 rounded-xl" />;
          }

          return (
            <motion.div
              key={item.day}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.015, duration: 0.3 }}
              onClick={() => setSelectedDay(item)}
              className={`
                h-10 sm:h-12 rounded-xl flex flex-col items-center justify-center font-mono font-bold text-xs cursor-pointer transition-all transform hover:scale-110 relative
                ${getStatusColor(item.status)}
                ${selectedDay?.day === item.day ? 'ring-2 ring-white shadow-lg' : ''}
              `}
            >
              <span>{item.day}</span>
              <span className="text-[9px] font-normal opacity-80 hidden sm:block">
                {item.status === 'weekend' ? '' : item.hours.split(' ')[0]}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Selected Day Info Drawer / Summary Box */}
      {selectedDay && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-3.5 rounded-xl bg-deep-space border border-electric-cyan/40 flex items-center justify-between text-xs font-mono"
        >
          <div>
            <span className="text-muted-lavender">Day {selectedDay.day} Status: </span>
            <strong className="text-warm-white uppercase">{selectedDay.status}</strong>
            <span className="text-muted-lavender ml-2">({selectedDay.note})</span>
          </div>
          <span className="text-electric-cyan font-bold">{selectedDay.hours} logged</span>
        </motion.div>
      )}

      {/* Summary KPI Footer Row */}
      <div className="mt-6 pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
        <div className="p-2.5 rounded-xl bg-deep-space/60 border border-white/5">
          <span className="text-[10px] font-mono text-muted-lavender">Total Working Days</span>
          <p className="font-display font-bold text-base text-warm-white">24 Days</p>
        </div>
        <div className="p-2.5 rounded-xl bg-deep-space/60 border border-white/5">
          <span className="text-[10px] font-mono text-data-green">Attendance Rate</span>
          <p className="font-display font-bold text-base text-data-green">91.6%</p>
        </div>
        <div className="p-2.5 rounded-xl bg-deep-space/60 border border-white/5">
          <span className="text-[10px] font-mono text-electric-cyan">Avg Clock Hours</span>
          <p className="font-display font-bold text-base text-electric-cyan">8.4 hrs/day</p>
        </div>
        <div className="p-2.5 rounded-xl bg-deep-space/60 border border-white/5">
          <span className="text-[10px] font-mono text-stellar-violet">Leave Balance</span>
          <p className="font-display font-bold text-base text-stellar-violet">14 Days Left</p>
        </div>
      </div>
    </GlassCard>
  );
};

export default AttendanceCalendar;
