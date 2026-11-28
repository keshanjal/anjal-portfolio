import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import MetricsStrip from './sections/MetricsStrip';
import EngineeringPillars from './sections/EngineeringPillars';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import AchievementsEdu from './sections/AchievementsEdu';
import ContactFooter from './sections/ContactFooter';
import ResumePage from './pages/ResumePage';

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (to) => {
    if (window.location.pathname === to) return;
    window.history.pushState({}, '', to);
    setPathname(to);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (pathname === '/resume') {
    return <ResumePage onNavigate={navigate} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-blue-500/20 selection:text-blue-700 dark:bg-[#0B0F19] dark:text-slate-100 dark:selection:text-blue-300">
      <Navbar onNavigate={navigate} />
      <main>
        <Hero onNavigate={navigate} />
        <MetricsStrip />
        <EngineeringPillars />
        <Experience />
        <Projects />
        <Skills />
        <AchievementsEdu />
      </main>
      <ContactFooter onNavigate={navigate} />
    </div>
  );
}