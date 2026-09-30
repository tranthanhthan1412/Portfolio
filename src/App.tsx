import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CvModal } from './components/CvModal';
import { portfolioData } from './data/portfolio';

export const App: React.FC = () => {
  const [isCvOpen, setIsCvOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B0F17] text-[#F1F5F9] flex flex-col font-sans selection:bg-[#38BDF8]/20 selection:text-[#38BDF8]">
      {/* Sticky Navigation */}
      <Navbar onOpenCv={() => setIsCvOpen(true)} />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero onOpenCv={() => setIsCvOpen(true)} />
        <About onOpenCv={() => setIsCvOpen(true)} />
        <Skills />
        <Projects />
        <Education />
        <Contact onOpenCv={() => setIsCvOpen(true)} />
      </main>

      {/* Footer */}
      <Footer />

      {/* PDF Resume Viewer Modal */}
      <CvModal
        isOpen={isCvOpen}
        onClose={() => setIsCvOpen(false)}
        cvUrl={portfolioData.personal.cvUrl}
        candidateName={portfolioData.personal.fullName}
      />
    </div>
  );
};

export default App;
