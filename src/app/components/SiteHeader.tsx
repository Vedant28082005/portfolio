import React from 'react';
import { Link } from 'react-router';

const link = 'text-sm font-medium text-[#55555C] hover:text-[#C8102E] transition-colors';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-[#E5E2E2]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
        <Link to="/" className="font-display font-extrabold text-[15px] tracking-tight text-[#141414] hover:text-[#C8102E] transition-colors">
          Vedant Sutariya
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-5 sm:gap-7">
          <Link to={{ pathname: '/', hash: '#projects' }} className={link}>Projects</Link>
          <Link to={{ pathname: '/', hash: '#skills' }} className={`${link} hidden sm:inline`}>Skills</Link>
          <Link to={{ pathname: '/', hash: '#contact' }} className={link}>Contact</Link>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="text-sm font-semibold text-white bg-[#C8102E] hover:bg-[#9E0B23] transition-colors px-3.5 py-1.5"
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
