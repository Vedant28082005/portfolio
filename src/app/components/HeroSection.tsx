import React, { useState, useEffect } from 'react';
import { Github, Linkedin, FileText, Download, X, Mail } from 'lucide-react';
import { MAILTO, GITHUB, LINKEDIN, AVAILABILITY_BADGE, AVAILABILITY_TEXT } from '../site';
import { ImageWithFallback } from './figma/ImageWithFallback';
import profileImg from '../../imports/ChatGPT_Image_Jun_4__2026__03_57_26_PM.png';

export function HeroSection() {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Close on Escape key
  useEffect(() => {
    if (!lightboxOpen) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setLightboxOpen(false); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightboxOpen]);

  // Prevent body scroll when lightbox is open
  useEffect(() => {
    document.body.style.overflow = lightboxOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [lightboxOpen]);

  return (
    <>
      {/* Profile Photo Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            className="absolute top-4 right-4 text-white bg-[#141417] border border-[#27272C] rounded-full p-2 hover:border-[#E03C45] hover:text-[#E03C45] transition-colors"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            className="relative max-w-xs sm:max-w-sm md:max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={profileImg}
              alt="Portrait of Vedant Sutariya, Embedded Systems Engineer"
              className="w-full h-full object-cover rounded-2xl border-2 border-[#E03C45]"
            />
          </div>
        </div>
      )}

    <section className="relative min-h-screen flex items-center pt-16 pb-12 overflow-hidden">
      {/* Background Grid Pattern */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'linear-gradient(to right, rgba(224,60,69, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(224,60,69, 0.05) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <div className="space-y-4 sm:space-y-6">
              <button
                onClick={() => setLightboxOpen(true)}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-[#E03C45] cursor-pointer hover:shadow-[0_0_25px_rgba(224,60,69,0.7)] hover:scale-105 transition-all duration-200 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#E03C45] focus:ring-offset-2 focus:ring-offset-[#0C0C0E]"
                aria-label="View profile photo"
              >
                <ImageWithFallback src={profileImg} alt="Portrait of Vedant Sutariya, Embedded Systems Engineer" className="w-full h-full object-cover" />
              </button>

              <div>
                <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[#F4F4F5] tracking-tight leading-none">
                  VEDANT <br /> SUTARIYA
                  <span className="sr-only"> — Embedded Systems Engineer</span>
                </h1>
                <div className="w-20 sm:w-24 h-[2px] bg-[#E03C45] mt-4 sm:mt-6" />
              </div>

              <div className="font-heading text-base sm:text-lg md:text-xl text-[#E03C45]">
                Embedded Systems Engineer · AI · Robotics
              </div>

              <div className="space-y-2">
                <span className="inline-flex items-center gap-2 font-label text-xs sm:text-sm text-[#D4D4D8] bg-[#D4D4D8]/10 border border-[#D4D4D8]/30 px-3 py-1.5 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-[#D4D4D8] animate-pulse flex-shrink-0" />
                  {AVAILABILITY_BADGE}
                </span>
                <p className="font-body text-sm sm:text-base text-[#F4F4F5]/80 max-w-xl leading-relaxed">
                  {AVAILABILITY_TEXT}
                </p>
              </div>

              <div className="space-y-2">
                <div className="font-label text-xs sm:text-sm text-[#F4F4F5] bg-[#141417] border border-[#27272C] inline-flex items-start sm:items-center px-3 sm:px-4 py-2 rounded-md max-w-full">
                  <span className="w-2 h-2 rounded-full bg-[#C9A15B] mr-2 sm:mr-3 mt-1 sm:mt-0 flex-shrink-0" />
                  <span className="leading-relaxed">B.Tech ICT @ PDEU · Major: ICT · Minor: Robotics</span>
                </div>
                <div className="font-label text-xs sm:text-sm text-[#6B7280] block mt-2">
                  Embedded Systems · AI/ML · Robotics · IoT
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 sm:gap-3 pt-2">
              <a
                href={MAILTO}
                className="flex items-center gap-2 px-4 sm:px-5 py-2.5 bg-[#E03C45] text-[#0C0C0E] font-label text-sm font-semibold rounded-md hover:bg-[#C42B35] transition-colors"
              >
                <Mail className="w-4 h-4" />
                Hire me
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 sm:px-5 py-2.5 border border-[#E03C45] text-[#E03C45] font-label text-sm rounded-md hover:bg-[#E03C45]/10 transition-colors"
              >
                <FileText className="w-4 h-4" />
                View Resume (PDF)
              </a>
              <a
                href="/resume.pdf"
                download
                className="flex items-center gap-2 px-4 sm:px-5 py-2.5 border border-[#E03C45] text-[#E03C45] font-label text-sm rounded-md hover:bg-[#E03C45]/10 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download
              </a>
              <a
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
                aria-label="Vedant Sutariya on GitHub"
                className="flex items-center justify-center p-2.5 border border-[#27272C] rounded-md text-[#6B7280] hover:text-[#E03C45] hover:border-[#E03C45] transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noreferrer"
                aria-label="Vedant Sutariya on LinkedIn"
                className="flex items-center justify-center p-2.5 border border-[#27272C] rounded-md text-[#6B7280] hover:text-[#E03C45] hover:border-[#E03C45] transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Right Column — Terminal */}
          <div className="lg:col-span-5 relative w-full">

            <div className="relative bg-[#141417] border border-[#E03C45] rounded-lg shadow-[inset_0_0_20px_rgba(224,60,69,0.15)] overflow-hidden">
              {/* Terminal Header */}
              <div className="bg-[#0F0F12] px-4 py-3 flex items-center gap-2 border-b border-[#27272C]">
                <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                <div className="ml-4 font-label text-xs text-[#6B7280]">bash — phys-agent</div>
              </div>

              {/* Terminal Body */}
              <div className="p-4 sm:p-6 font-heading text-xs sm:text-sm text-[#D4D4D8] leading-relaxed space-y-2 overflow-x-auto">
                <div><span className="text-[#6B7280]">$</span> phys-agent status --verbose</div>
                <div className="flex justify-between gap-2 min-w-0">
                  <span className="truncate">[OK] ESP32 Node #1</span>
                  <span className="text-white flex-shrink-0">ONLINE</span>
                </div>
                <div className="flex justify-between gap-2 min-w-0">
                  <span className="truncate">[OK] RPi5 Core</span>
                  <span className="text-white flex-shrink-0">RUNNING</span>
                </div>
                <div className="flex justify-between gap-2 min-w-0">
                  <span className="truncate">[OK] TG30 LiDAR</span>
                  <span className="text-white flex-shrink-0">SCANNING</span>
                </div>
                <div className="flex justify-between gap-2 min-w-0">
                  <span className="truncate">[OK] MCP Server</span>
                  <span className="text-white flex-shrink-0">ACTIVE</span>
                </div>
                <div className="text-[#E03C45] text-xs sm:text-sm break-all">&gt; Temp: 31.4°C | Humidity: 68% | eCO2: 412ppm</div>
                <div className="text-[#E03C45] text-xs sm:text-sm">&gt; Bearing FFT: [Normal] Kurtosis=2.1 OK</div>
                <div className="animate-pulse"><span className="text-[#6B7280]">$</span> _</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
    </>
  );
}
