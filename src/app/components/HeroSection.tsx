import React, { useState, useEffect } from 'react';
import { Github, Linkedin, X, Mail } from 'lucide-react';
import { MAILTO, GITHUB, LINKEDIN, AVAILABILITY_BADGE, AVAILABILITY_TEXT } from '../site';
import { ImageWithFallback } from './figma/ImageWithFallback';
import profileImg from '../../imports/ChatGPT_Image_Jun_4__2026__03_57_26_PM.png';

export function HeroSection() {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setLightboxOpen(false); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightboxOpen]);

  useEffect(() => {
    document.body.style.overflow = lightboxOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [lightboxOpen]);

  return (
    <>
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-4" data-surface="dark"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            className="absolute top-4 right-4 text-ink bg-accent p-2 hover:bg-accent-deep transition-colors"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="relative max-w-xs sm:max-w-sm md:max-w-md w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={profileImg}
              alt="Portrait of Vedant Sutariya, Embedded Systems Engineer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      <section data-surface="blue" className="bg-brand text-white">
        <div className="lg:flex lg:min-h-[calc(100vh-56px)]">
          {/* Left: identity */}
          <div className="flex-1 flex items-center px-5 sm:px-8 lg:pl-[max(2rem,calc((100vw-72rem)/2+2rem))] lg:pr-16 py-14 sm:py-20 order-2 lg:order-1">
            <div className="max-w-xl">
              <h1 className="font-display font-extrabold text-[44px] sm:text-6xl xl:text-7xl leading-[0.95] tracking-[-0.035em] text-white">
                Vedant<br />Sutariya
                <span className="sr-only"> — Embedded Systems Engineer</span>
              </h1>
              <div className="w-16 h-[4px] bg-accent mt-7 mb-6" />

              <p className="font-display text-lg sm:text-xl font-medium text-accent">
                Embedded systems engineer
              </p>
              <p className="font-body text-lg sm:text-xl text-white leading-snug mt-1">
                Firmware, IoT, AI and robotics.
              </p>

              <div className="mt-8 border-l-[3px] border-accent pl-4">
                <p className="font-display font-semibold text-sm text-white">{AVAILABILITY_BADGE}</p>
                <p className="font-body text-[15px] text-white/85 leading-relaxed mt-1">{AVAILABILITY_TEXT}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3 mt-9">
                <a
                  href={MAILTO}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-accent text-ink font-display text-sm font-semibold hover:bg-accent-deep transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Hire me
                </a>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center px-5 py-3 border border-white text-white font-display text-sm font-semibold hover:bg-white hover:text-brand transition-colors"
                >
                  View resume (PDF)
                </a>
                <a
                  href="/resume.pdf"
                  download
                  className="font-display text-sm font-medium text-white underline underline-offset-4 hover:text-accent transition-colors"
                >
                  Download
                </a>
                <span className="flex items-center gap-1 ml-1">
                  <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="Vedant Sutariya on GitHub" className="p-2 text-white hover:text-accent transition-colors">
                    <Github className="w-5 h-5" />
                  </a>
                  <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="Vedant Sutariya on LinkedIn" className="p-2 text-white hover:text-accent transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </a>
                </span>
              </div>
            </div>
          </div>

          {/* Right: red panel with portrait and facts */}
          <div className="lg:w-[42%] bg-brand-deep text-white flex flex-col justify-center px-5 sm:px-8 lg:px-12 py-10 sm:py-14 order-1 lg:order-2">
            <button
              onClick={() => setLightboxOpen(true)}
              className="block w-full max-w-sm mx-auto lg:mx-0 aspect-[4/5] overflow-hidden bg-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-deep"
              aria-label="View profile photo"
            >
              <ImageWithFallback src={profileImg} alt="Portrait of Vedant Sutariya, Embedded Systems Engineer" className="w-full h-full object-cover" />
            </button>
            <dl className="mt-8 max-w-sm mx-auto lg:mx-0 w-full divide-y divide-white/25 border-y border-white/25">
              <div className="flex justify-between gap-4 py-3">
                <dt className="font-display text-sm text-white/85">Education</dt>
                <dd className="font-display text-sm font-semibold text-accent text-right">B.Tech ICT, PDEU</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="font-display text-sm text-white/85">Focus</dt>
                <dd className="font-display text-sm font-semibold text-accent text-right">Minor in Robotics</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="font-display text-sm text-white/85">Graduating</dt>
                <dd className="font-display text-sm font-semibold text-accent text-right">2027</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
