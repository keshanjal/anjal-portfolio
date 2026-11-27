import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import MetricsStrip from './sections/MetricsStrip';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import AchievementsEdu from './sections/AchievementsEdu';
import ContactFooter from './sections/ContactFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#0B1120] dark:text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <MetricsStrip />
        <Experience />
        <Projects />
        <Skills />
        <AchievementsEdu />
      </main>
      <ContactFooter />
    </div>
  );
}