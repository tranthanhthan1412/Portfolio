import React, { useState } from 'react';
import { SiteHeader } from './components/layout/SiteHeader';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { EducationSection } from './components/sections/EducationSection';
import { ContactSection } from './components/sections/ContactSection';
import { SiteFooter } from './components/layout/SiteFooter';
import { ResumeModal } from './components/modals/ResumeModal';
import { portfolioData } from './data/portfolio';

export const App: React.FC = () => {
  const [isCvOpen, setIsCvOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B0F17] text-[#F1F5F9] flex flex-col font-sans selection:bg-[#38BDF8]/20 selection:text-[#38BDF8]">
      {/* Sticky Navigation */}
      <SiteHeader onOpenCv={() => setIsCvOpen(true)} />

      {/* Main Content Sections */}
      <main className="flex-1">
        <HeroSection onOpenCv={() => setIsCvOpen(true)} />
        <AboutSection onOpenCv={() => setIsCvOpen(true)} />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection onOpenCv={() => setIsCvOpen(true)} />
      </main>

      {/* SiteFooter */}
      <SiteFooter />

      {/* PDF Resume Viewer Modal */}
      <ResumeModal
        isOpen={isCvOpen}
        onClose={() => setIsCvOpen(false)}
        cvUrl={portfolioData.personal.cvUrl}
        candidateName={portfolioData.personal.fullName}
      />
    </div>
  );
};

export default App;
