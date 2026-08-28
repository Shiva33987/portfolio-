import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  CalendarCheck2, 
  TrendingUp, 
  FileSpreadsheet, 
  Settings, 
  ArrowLeft, 
  Download, 
  Sparkles,
  RefreshCw,
  FileText,
  CheckCircle,
  Menu,
  X
} from 'lucide-react';
import Sidebar from './Sidebar';
import DashboardNav from './DashboardNav';
import EmployeeProfile from './EmployeeProfile';
import AttendanceCalendar from './AttendanceCalendar';
import PerformanceCharts from './PerformanceCharts';
import DepartmentOverview from './DepartmentOverview';
import GlassCard from '../../ui/GlassCard';

export const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [isDark, setIsDark] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState({
    name: 'Priya Sharma',
    role: 'Senior Data Analyst',
    department: 'Business Intelligence',
    email: 'priya.sharma@company.com',
    phone: '+91 9876543210',
    joined: 'March 2022',
    location: 'Hyderabad, India',
    skills: ['Python', 'SQL', 'Power BI', 'Tableau', 'Excel'],
    avatar: 'PS',
    status: 'active',
    empId: 'EMP-BI-8824'
  });

  return (
    <div className={`min-h-screen flex ${isDark ? 'bg-deep-space text-warm-white' : 'bg-[#0E0C22] text-[#F0EEFF]'}`}>
      {/* Desktop Fixed Sidebar */}
      <div className="hidden lg:block">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isDark={isDark}
          setIsDark={setIsDark}
        />
      </div>

      {/* Mobile Drawer Sidebar */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <motion.div
            initial={{ opacity: 0, x: -300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -300 }}
            className="fixed inset-y-0 left-0 z-50 lg:hidden shadow-2xl"
          >
            <div className="relative">
              <button
                onClick={() => setMobileSidebarOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-card-surface text-white z-50"
              >
                <X className="w-5 h-5" />
              </button>
              <Sidebar
                activeTab={activeTab}
                setActiveTab={(tab) => {
                  setActiveTab(tab);
                  setMobileSidebarOpen(false);
                }}
                isDark={isDark}
                setIsDark={setIsDark}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto max-h-screen">
        {/* Mobile Header Toggle */}
        <div className="lg:hidden p-4 border-b border-cosmic-purple/30 bg-card-surface flex items-center justify-between">
          <button
            onClick={() => setMobileSidebarOpen(true)}
            className="p-2 rounded-xl bg-deep-space border border-cosmic-purple/40 text-warm-white flex items-center gap-2 text-xs font-mono"
          >
            <Menu className="w-4 h-4 text-electric-cyan" />
            <span>Menu & Tabs</span>
          </button>

          <Link
            to="/"
            className="text-xs font-mono text-electric-cyan flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Main Portfolio</span>
          </Link>
        </div>

        {/* Global Dashboard Navigation Bar */}
        <DashboardNav
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          isDark={isDark}
          setIsDark={setIsDark}
        />

        {/* Main Dashboard Dynamic View Container */}
        <main className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl w-full mx-auto">
          {/* TAB 1: OVERALL DASHBOARD VIEW */}
          {activeTab === 'dashboard' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              {/* TOP ROW: Selected Employee Profile + Attendance Calendar Heatmap */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-5 h-full">
                  <EmployeeProfile employee={selectedEmployee} />
                </div>
                <div className="lg:col-span-7 h-full">
                  <AttendanceCalendar />
                </div>
              </div>

              {/* MIDDLE ROW: Full Performance KPI Cards & Interactive Charts */}
              <PerformanceCharts />

              {/* BOTTOM ROW: Team Overview Directory */}
              <DepartmentOverview
                onSelectEmployee={(emp) => {
                  setSelectedEmployee(emp);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                searchTerm={searchTerm}
              />
            </motion.div>
          )}

          {/* TAB 2: EMPLOYEES DIRECTORY */}
          {activeTab === 'employees' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-cosmic-purple/20">
                <div>
                  <h2 className="font-display font-bold text-2xl text-warm-white">
                    Employee Directory & Org Overview
                  </h2>
                  <p className="text-xs font-mono text-muted-lavender">
                    Select any profile to load metrics into the active dashboard inspector
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-5">
                  <EmployeeProfile employee={selectedEmployee} />
                </div>
                <div className="lg:col-span-7">
                  <DepartmentOverview
                    onSelectEmployee={(emp) => setSelectedEmployee(emp)}
                    searchTerm={searchTerm}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: ATTENDANCE TRACKER FULL VIEW */}
          {activeTab === 'attendance' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <AttendanceCalendar />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <GlassCard glow="cyan" className="p-5">
                  <span className="text-xs font-mono text-muted-lavender">Monthly Compliance</span>
                  <p className="text-2xl font-display font-bold text-electric-cyan mt-1">98.2%</p>
                  <p className="text-xs text-muted-lavender mt-1">Zero unauthorized absences</p>
                </GlassCard>
                <GlassCard glow="green" className="p-5">
                  <span className="text-xs font-mono text-muted-lavender">Overtime Logged</span>
                  <p className="text-2xl font-display font-bold text-data-green mt-1">+16.5 Hrs</p>
                  <p className="text-xs text-muted-lavender mt-1">Sprint delivery support</p>
                </GlassCard>
                <GlassCard glow="purple" className="p-5">
                  <span className="text-xs font-mono text-muted-lavender">WFH Allowance Left</span>
                  <p className="text-2xl font-display font-bold text-stellar-violet mt-1">6 Days</p>
                  <p className="text-xs text-muted-lavender mt-1">Cycle ends Nov 30</p>
                </GlassCard>
              </div>
            </motion.div>
          )}

          {/* TAB 4: PERFORMANCE VIEW */}
          {activeTab === 'performance' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <PerformanceCharts />
            </motion.div>
          )}

          {/* TAB 5: BI REPORTS VIEW */}
          {activeTab === 'reports' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <GlassCard glow="cyan" className="p-8">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-cosmic-purple/20">
                  <div>
                    <h3 className="font-display font-bold text-2xl text-warm-white">
                      Automated Executive BI Reports
                    </h3>
                    <p className="text-xs font-mono text-muted-lavender">
                      Generated via Python, SQL & Power BI Scheduled Pipelines
                    </p>
                  </div>
                  <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-electric-cyan text-deep-space font-display font-bold text-xs shadow-lg hover:shadow-electric-cyan/40 transition-all">
                    <Download className="w-4 h-4" />
                    <span>Export Monthly Dossier</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { title: 'Q3 Enterprise Workforce Productivity Report', size: '2.4 MB', date: 'Oct 2024', format: 'PDF + Excel' },
                    { title: 'Department Churn & Skill Gap Assessment', size: '1.8 MB', date: 'Sep 2024', format: 'Power BI Dashboard' },
                    { title: 'Weekly Sprint Velocity & Task Burndown', size: '890 KB', date: 'Yesterday', format: 'Automated CSV' },
                    { title: 'Compensation & Benchmark Competency Matrix', size: '3.1 MB', date: 'Aug 2024', format: 'Encrypted Dossier' },
                  ].map((report, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-deep-space/70 border border-cosmic-purple/30 flex items-center justify-between hover:border-electric-cyan transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-cosmic-purple/20 flex items-center justify-center text-electric-cyan">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-display font-bold text-sm text-warm-white">{report.title}</h4>
                          <span className="text-[11px] font-mono text-muted-lavender">{report.format} · {report.size}</span>
                        </div>
                      </div>
                      <button className="p-2 rounded-lg bg-white/5 hover:bg-electric-cyan/20 text-electric-cyan transition-colors">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          )}

          {/* TAB 6: SETTINGS VIEW */}
          {activeTab === 'settings' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <GlassCard glow="purple" className="p-8 max-w-2xl">
                <h3 className="font-display font-bold text-2xl text-warm-white mb-2">
                  System Preferences
                </h3>
                <p className="text-xs font-mono text-muted-lavender mb-6">
                  Configure real-time analytics alerts, theme parameters, and API webhooks.
                </p>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-xl bg-deep-space/60 border border-white/5">
                    <div>
                      <h4 className="font-display font-bold text-sm text-warm-white">Dark Cosmos Visual Engine</h4>
                      <p className="text-xs text-muted-lavender">Enable high contrast dark cosmic theme</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={isDark}
                      onChange={() => setIsDark(!isDark)}
                      className="w-5 h-5 accent-electric-cyan cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-xl bg-deep-space/60 border border-white/5">
                    <div>
                      <h4 className="font-display font-bold text-sm text-warm-white">Real-time KPI Alerts</h4>
                      <p className="text-xs text-muted-lavender">Push notifications on sprint anomaly discovery</p>
                    </div>
                    <input type="checkbox" defaultChecked className="w-5 h-5 accent-data-green cursor-pointer" />
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-xl bg-deep-space/60 border border-white/5">
                    <div>
                      <h4 className="font-display font-bold text-sm text-warm-white">Daily Attendance Auto-Sync</h4>
                      <p className="text-xs text-muted-lavender">Biometric clock sync every 24h</p>
                    </div>
                    <input type="checkbox" defaultChecked className="w-5 h-5 accent-cosmic-purple cursor-pointer" />
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
