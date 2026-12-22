import React from 'react';
import '../styles/fonts.css';

import { SiteHeader } from './components/SiteHeader';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { TechnicalSkillsSection } from './components/TechnicalSkillsSection';
import { HardwareSection } from './components/HardwareSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#141414] selection:bg-[#C8102E] selection:text-white">
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <TechnicalSkillsSection />
        <HardwareSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
