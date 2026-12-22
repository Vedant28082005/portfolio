import React from 'react';

export function Footer() {
  return (
    <footer className="bg-[#0C0C0E] border-t border-[#27272C] py-10 sm:py-12">
      <div className="container mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6 text-center md:text-left">

        <div>
          <div className="font-display font-bold text-[#F4F4F5] tracking-wider mb-1">
            VEDANT SUTARIYA
          </div>
          <div className="font-label text-xs text-[#E03C45]">
            Embedded Systems Engineer · AI · Robotics
          </div>
          <div className="font-label text-xs text-[#6B7280] mt-1">
            vedantsutariya.com
          </div>
        </div>

        <div>
          <div className="font-label text-xs text-[#6B7280]">
            Built with: Vite · React · Tailwind · Cloudflare
          </div>
        </div>

        <div className="md:text-right">
          <div className="font-label text-xs text-[#6B7280] mb-1 flex items-center justify-center md:justify-end gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4D4D8]" />
            All systems operational
          </div>
          <div className="font-label text-xs text-[#6B7280]">
            © {new Date().getFullYear()}
          </div>
        </div>

      </div>
    </footer>
  );
}
