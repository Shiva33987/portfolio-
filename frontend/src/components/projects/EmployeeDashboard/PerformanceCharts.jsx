import React from 'react';
import { 
  LineChart, 
  Line, 
  RadarChart, 
  Radar, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  CartesianGrid 
} from 'recharts';
import { 
  CheckCircle2, 
  TrendingUp, 
  Award, 
  FolderKanban, 
  Star, 
  Sparkles,
  Zap
} from 'lucide-react';
import GlassCard from '../../ui/GlassCard';

export const PerformanceCharts = () => {
  // Monthly performance score trend (Jan - Dec)
  const lineData = [
    { month: 'Jan', score: 4.1, avg: 3.8 },
    { month: 'Feb', score: 4.3, avg: 3.9 },
    { month: 'Mar', score: 4.2, avg: 3.9 },
    { month: 'Apr', score: 4.5, avg: 4.0 },
    { month: 'May', score: 4.4, avg: 4.0 },
    { month: 'Jun', score: 4.6, avg: 4.1 },
    { month: 'Jul', score: 4.7, avg: 4.1 },
    { month: 'Aug', score: 4.6, avg: 4.2 },
    { month: 'Sep', score: 4.8, avg: 4.2 },
    { month: 'Oct', score: 4.85, avg: 4.3 },
    { month: 'Nov', score: 4.9, avg: 4.3 },
    { month: 'Dec', score: 4.95, avg: 4.4 },
  ];

  // Competency Radar Chart
  const radarData = [
    { subject: 'Technical', value: 96, fullMark: 100 },
    { subject: 'Delivery', value: 92, fullMark: 100 },
    { subject: 'Innovation', value: 88, fullMark: 100 },
    { subject: 'Collaboration', value: 94, fullMark: 100 },
    { subject: 'Leadership', value: 86, fullMark: 100 },
    { subject: 'Communication', value: 90, fullMark: 100 },
  ];

  // Weekly task completion vs target
  const barData = [
    { week: 'W1', completed: 22, target: 20 },
    { week: 'W2', completed: 25, target: 24 },
    { week: 'W3', completed: 19, target: 20 },
    { week: 'W4', completed: 26, target: 22 },
    { week: 'W5', completed: 24, target: 22 },
  ];

  return (
    <div className="space-y-8">
      {/* 4 KPI CARDS ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* KPI 1: Tasks Completed Ring */}
        <GlassCard glow="cyan" className="p-5 border-electric-cyan/30 flex items-center justify-between">
          <div>
            <span className="text-xs font-mono text-muted-lavender">Tasks Completed</span>
            <h4 className="font-display font-black text-2xl sm:text-3xl text-warm-white mt-1">
              87 <span className="text-sm font-normal text-muted-lavender">/ 100</span>
            </h4>
            <span className="inline-block text-[11px] font-mono text-data-green mt-1">
              +14% vs last sprint
            </span>
          </div>
          {/* Circular SVG Ring */}
          <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
            <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-white/10"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-electric-cyan transition-all duration-1000"
                strokeDasharray="87, 100"
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <span className="absolute font-mono text-xs font-bold text-electric-cyan">
              87%
            </span>
          </div>
        </GlassCard>

        {/* KPI 2: Attendance % */}
        <GlassCard glow="green" className="p-5 border-data-green/30 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-muted-lavender">Attendance Rate</span>
            <div className="w-7 h-7 rounded-lg bg-data-green/15 flex items-center justify-center text-data-green">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="my-2">
            <h4 className="font-display font-black text-2xl sm:text-3xl text-data-green">
              92.4%
            </h4>
            <div className="w-full h-2 bg-deep-space rounded-full mt-2 overflow-hidden border border-white/5">
              <div className="w-[92.4%] h-full bg-gradient-to-r from-electric-cyan to-data-green rounded-full shadow-[0_0_10px_#39FF9A]" />
            </div>
          </div>
          <span className="text-[11px] font-mono text-muted-lavender">
            22 days logged this month
          </span>
        </GlassCard>

        {/* KPI 3: Performance Score 4.8/5.0 */}
        <GlassCard glow="purple" className="p-5 border-cosmic-purple/40 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-muted-lavender">Performance Score</span>
            <div className="w-7 h-7 rounded-lg bg-cosmic-purple/20 flex items-center justify-center text-stellar-violet">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="my-1">
            <div className="flex items-baseline gap-1.5">
              <h4 className="font-display font-black text-2xl sm:text-3xl text-warm-white">
                4.8
              </h4>
              <span className="text-sm text-muted-lavender font-mono">/ 5.0</span>
            </div>
            <div className="flex items-center gap-1 mt-1 text-amber-300">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
              ))}
              <span className="text-xs font-mono text-amber-300 ml-1">Top 5%</span>
            </div>
          </div>
          <span className="text-[11px] font-mono text-stellar-violet font-semibold">
            Exceeds Expectations
          </span>
        </GlassCard>

        {/* KPI 4: Projects Delivered */}
        <GlassCard glow="violet" className="p-5 border-stellar-violet/30 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-muted-lavender">Projects Delivered</span>
            <div className="w-7 h-7 rounded-lg bg-stellar-violet/20 flex items-center justify-center text-stellar-violet">
              <FolderKanban className="w-4 h-4" />
            </div>
          </div>
          <div className="my-2">
            <h4 className="font-display font-black text-2xl sm:text-3xl text-warm-white">
              12 <span className="text-xs font-mono text-muted-lavender font-normal">Active & Done</span>
            </h4>
            <span className="inline-block text-[11px] font-mono text-electric-cyan">
              3 BI pipelines in progress
            </span>
          </div>
          <span className="text-[11px] font-mono text-muted-lavender">
            100% on-time milestone delivery
          </span>
        </GlassCard>
      </div>

      {/* CHARTS ROW 1: Trend Line Chart & Competency Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Monthly Performance Trend Line Chart (7 cols) */}
        <div className="lg:col-span-7">
          <GlassCard glow="cyan" className="p-6 h-full flex flex-col justify-between border-cosmic-purple/30">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-cosmic-purple/20">
              <div>
                <h3 className="font-display font-bold text-lg text-warm-white flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-electric-cyan" />
                  Monthly Performance Score Trajectory
                </h3>
                <p className="text-xs font-mono text-muted-lavender">
                  Employee rating trend compared to departmental benchmark (Jan – Dec)
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs font-mono">
                <span className="flex items-center gap-1.5 text-electric-cyan">
                  <span className="w-2.5 h-2.5 rounded-full bg-electric-cyan" /> Score
                </span>
                <span className="flex items-center gap-1.5 text-muted-lavender">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/30" /> Dept Avg
                </span>
              </div>
            </div>

            <div className="h-64 sm:h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(108,61,232,0.15)" />
                  <XAxis dataKey="month" stroke="#A89BC8" fontSize={11} tickLine={false} />
                  <YAxis domain={[3.0, 5.0]} stroke="#A89BC8" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#111128',
                      borderColor: '#00D4FF',
                      borderRadius: '12px',
                      fontSize: '12px',
                      color: '#F0EEFF',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke="#00D4FF"
                    strokeWidth={3}
                    dot={{ fill: '#00D4FF', r: 4, strokeWidth: 2, stroke: '#0A0A1A' }}
                    activeDot={{ r: 7, fill: '#39FF9A', stroke: '#00D4FF' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="avg"
                    stroke="rgba(168, 155, 200, 0.4)"
                    strokeWidth={2}
                    strokeDasharray="4 4"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>

        {/* Competency Radar Chart (5 cols) */}
        <div className="lg:col-span-5">
          <GlassCard glow="purple" className="p-6 h-full flex flex-col justify-between border-cosmic-purple/30">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-cosmic-purple/20">
              <div>
                <h3 className="font-display font-bold text-lg text-warm-white flex items-center gap-2">
                  <Zap className="w-4 h-4 text-data-green" />
                  Competency Radar Mapping
                </h3>
                <p className="text-xs font-mono text-muted-lavender">
                  6-Dimensional Skill Evaluation
                </p>
              </div>
              <span className="text-[10px] font-mono text-data-green bg-data-green/10 px-2 py-0.5 rounded border border-data-green/30">
                Balanced Profile
              </span>
            </div>

            <div className="h-64 sm:h-72 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart outerRadius="75%" data={radarData}>
                  <PolarGrid stroke="rgba(108,61,232,0.25)" />
                  <PolarAngleAxis dataKey="subject" stroke="#F0EEFF" fontSize={11} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#A89BC8" fontSize={9} />
                  <Radar
                    name="Proficiency"
                    dataKey="value"
                    stroke="#6C3DE8"
                    fill="#00D4FF"
                    fillOpacity={0.45}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#111128',
                      borderColor: '#6C3DE8',
                      borderRadius: '12px',
                      fontSize: '12px',
                      color: '#F0EEFF',
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* CHARTS ROW 2: Weekly Task Completion vs Target Bar Chart */}
      <GlassCard glow="green" className="p-6 border-data-green/30">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-cosmic-purple/20">
          <div>
            <h3 className="font-display font-bold text-lg text-warm-white">
              Weekly Task Completion vs Assigned Sprint Target
            </h3>
            <p className="text-xs font-mono text-muted-lavender">
              Current sprint cycle throughput performance (Units completed)
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="flex items-center gap-1.5 text-data-green">
              <span className="w-3 h-3 rounded bg-data-green" /> Completed Tasks
            </span>
            <span className="flex items-center gap-1.5 text-stellar-violet">
              <span className="w-3 h-3 rounded bg-stellar-violet" /> Sprint Target
            </span>
          </div>
        </div>

        <div className="h-56 sm:h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(108,61,232,0.15)" />
              <XAxis dataKey="week" stroke="#A89BC8" fontSize={11} tickLine={false} />
              <YAxis stroke="#A89BC8" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#111128',
                  borderColor: '#39FF9A',
                  borderRadius: '12px',
                  fontSize: '12px',
                  color: '#F0EEFF',
                }}
              />
              <Bar dataKey="completed" fill="#39FF9A" radius={[6, 6, 0, 0]} />
              <Bar dataKey="target" fill="#9B5DE5" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>
    </div>
  );
};

export default PerformanceCharts;
