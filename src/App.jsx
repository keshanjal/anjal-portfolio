// src/App.jsx
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import MetricsStrip from './sections/MetricsStrip';
import EngineeringPillars from './sections/EngineeringPillars';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import AchievementsEdu from './sections/AchievementsEdu';
import ContactFooter from './sections/ContactFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-blue-500/20 selection:text-blue-700 dark:bg-[#0B0F19] dark:text-slate-100 dark:selection:text-blue-300">
      <Navbar />
      <main>
        <Hero />
        <MetricsStrip />
        <EngineeringPillars />
        <Experience />
        <Projects />
        <Skills />
        <AchievementsEdu />
      </main>
      <ContactFooter />
    </div>
  );
}