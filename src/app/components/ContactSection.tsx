import React from 'react';
import { Mail, Github, Linkedin, Download } from 'lucide-react';

const link = 'inline-flex items-center gap-2 font-display text-[15px] font-medium text-white underline underline-offset-4 hover:text-sun transition-colors';

export function ContactSection() {
  return (
    <section id="contact" data-surface="blue" className="scroll-mt-14 bg-brand text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24">
        <h2 className="font-display font-extrabold text-4xl sm:text-6xl tracking-[-0.03em] leading-none text-white">
          Let's build something.
        </h2>
        <p className="font-body text-lg sm:text-xl text-white/90 max-w-xl mt-6 leading-snug">
          Open to embedded systems and firmware roles: a ~6-month internship after December 2026 and full-time from 2027.
        </p>

        <a
          href="mailto:vedant@vedantsutariya.com"
          className="inline-flex items-center gap-3 mt-10 px-6 py-4 bg-sun text-ink font-display font-bold text-base sm:text-lg hover:bg-sun-deep transition-colors max-w-full"
        >
          <Mail className="w-5 h-5 flex-shrink-0" />
          <span className="break-all">vedant@vedantsutariya.com</span>
        </a>

        <div className="flex flex-wrap gap-x-8 gap-y-3 mt-8">
          <a href="https://github.com/Vedant28082005" target="_blank" rel="noreferrer" className={link}>
            <Github className="w-4 h-4" /> github.com/Vedant28082005
          </a>
          <a href="https://www.linkedin.com/in/vedant-sutariya-776268285" target="_blank" rel="noreferrer" className={link}>
            <Linkedin className="w-4 h-4" /> LinkedIn
          </a>
          <a href="/Vedant-Sutariya.vcf" download className={link}>
            <Download className="w-4 h-4" /> Save contact (.vcf)
          </a>
        </div>

        <p className="font-display text-sm text-white/85 mt-12 pt-6 border-t border-white/30">
          Currently open to: Embedded / Firmware Internship, Full-time from 2027
        </p>
      </div>
    </section>
  );
}
