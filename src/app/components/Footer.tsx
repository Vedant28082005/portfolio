import React from 'react';

export function Footer() {
  return (
    <footer data-surface="blue" className="bg-brand text-white border-t-4 border-accent">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="font-display font-extrabold tracking-tight">Vedant Sutariya</div>
          <div className="font-display text-xs text-white/85 mt-1">Embedded Systems Engineer · AI · Robotics · vedantsutariya.com</div>
        </div>
        <div className="font-display text-xs text-white/85">© {new Date().getFullYear()}</div>
      </div>
    </footer>
  );
}
