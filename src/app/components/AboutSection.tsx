import React from 'react';
import { Block } from './Block';

const stats = [
  { value: 'Winner', label: 'Hackathons' },
  { value: '5+', label: 'Live projects' },
  { value: '2027', label: 'Graduating' },
];

export function AboutSection() {
  return (
    <Block title="About">
      <p className="font-body text-2xl sm:text-[28px] leading-snug text-[#141414] max-w-2xl">
        I build things that connect the physical world to intelligent systems.
      </p>
      <div className="mt-6 space-y-4 max-w-2xl font-body text-[17px] leading-relaxed text-[#55555C]">
        <p>
          B.Tech ICT student at PDEU (CGPA 8.86) with a Minor in Robotics. I work across embedded systems, IoT, and AI — from writing AVR C firmware and wiring I2C sensors to building Gemini-powered agents and deploying ML classifiers on edge hardware.
        </p>
        <p>Hackathon winner — 1st place at PDEU's IoT with Deep Learning hackathon.</p>
        <p>
          <a href="/resume.pdf" target="_blank" rel="noreferrer" className="text-[#C8102E] font-medium underline underline-offset-4 hover:text-[#9E0B23] transition-colors">
            Read the full Vedant Sutariya résumé (PDF)
          </a>
        </p>
      </div>
      <dl className="mt-10 grid grid-cols-3 border-t border-[#E5E2E2] max-w-2xl">
        {stats.map((s) => (
          <div key={s.label} className="pt-5 pr-3">
            <dd className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight text-[#C8102E]">{s.value}</dd>
            <dt className="font-display text-sm text-[#55555C] mt-1">{s.label}</dt>
          </div>
        ))}
      </dl>
    </Block>
  );
}
