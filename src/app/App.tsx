import React from 'react';
import '../styles/fonts.css';

import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { TechnicalSkillsSection } from './components/TechnicalSkillsSection';
import { HardwareSection } from './components/HardwareSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const Divider = () => (
  <div className="w-full flex justify-center py-4 bg-[#0C0C0E]">
    <div className="w-px h-16 bg-gradient-to-b from-[#27272C] via-[#E03C45] to-[#27272C] opacity-50" />
  </div>
);

export default function App() {
  return (
    <main className="min-h-screen bg-[#0C0C0E] text-[#F4F4F5] selection:bg-[#E03C45] selection:text-[#0C0C0E]">

      <HeroSection />

      <div className="w-full flex justify-center py-4 bg-[#0C0C0E]">
        <div className="w-px h-16 bg-gradient-to-b from-[#E03C45] to-transparent opacity-50" />
      </div>

      <AboutSection />
      <Divider />

      <TechnicalSkillsSection />
      <Divider />

      <HardwareSection />
      <Divider />

      <ProjectsSection />
      <Divider />

      <ContactSection />

      <Footer />
    </main>
  );
}
