import React, { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import Certifications from './components/sections/Certifications';
import Contact from './components/sections/Contact';
import Dashboard from './components/projects/EmployeeDashboard/Dashboard';
import ParticleField from './components/ui/ParticleField';
import ResumeModal from './components/ui/ResumeModal';

// Home Page aggregating all orchestrated sections
const HomePage = ({ onOpenResume }) => {
  return (
    <div className="relative min-h-screen">
      <Navbar onOpenResume={onOpenResume} />
      <main>
        <Hero onOpenResume={onOpenResume} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Contact onOpenResume={onOpenResume} />
      </main>
      <Footer onOpenResume={onOpenResume} />
    </div>
  );
};

export const App = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const location = useLocation();
  const isDashboardRoute = location.pathname.startsWith('/projects/employee-dashboard');

  return (
    <div className="relative min-h-screen bg-deep-space text-warm-white selection:bg-cosmic-purple selection:text-white">
      {/* Background Neural Particle Field (Active across app, subtle) */}
      {!isDashboardRoute && <ParticleField />}

      {/* Main Routing Switch */}
      <Routes>
        <Route
          path="/"
          element={<HomePage onOpenResume={() => setIsResumeOpen(true)} />}
        />
        <Route
          path="/projects/employee-dashboard"
          element={<Dashboard />}
        />
        {/* Fallback to home */}
        <Route
          path="*"
          element={<HomePage onOpenResume={() => setIsResumeOpen(true)} />}
        />
      </Routes>

      {/* Interactive Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
};

export default App;
