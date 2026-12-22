import React from 'react';

// Shared section layout: title in a narrow left column, content on the right.
export function Block({ id, title, children, tone = 'white' }: { id?: string; title: string; children: React.ReactNode; tone?: 'white' | 'tint' }) {
  return (
    <section id={id} className={`scroll-mt-14 border-t border-[#E5E2E2] ${tone === 'tint' ? 'bg-[#FBF6F6]' : 'bg-white'}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-3">
          <span className="block w-8 h-[3px] bg-[#C8102E] mb-4" />
          <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#141414]">{title}</h2>
        </div>
        <div className="lg:col-span-9 min-w-0">{children}</div>
      </div>
    </section>
  );
}
