import React from 'react';
import { Link } from 'react-router';

const link = 'text-sm font-medium text-white hover:text-accent transition-colors';

export function SiteHeader() {
  return (
    <header data-surface="blue" className="sticky top-0 z-40 bg-brand border-b border-white/20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
        <Link to="/" className="font-display font-extrabold text-[15px] tracking-tight text-white hover:text-accent transition-colors">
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
            className="text-sm font-semibold text-ink bg-accent hover:bg-accent-deep transition-colors px-3.5 py-1.5"
          >
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
