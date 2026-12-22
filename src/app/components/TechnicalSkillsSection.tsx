import React from 'react';

const skillCategories = [
  {
    title: 'Embedded & IoT',
    color: 'text-[#C9A15B]',
    borderColor: 'border-[#C9A15B]/20',
    items: ['Embedded Systems', 'Embedded C', 'AVR C', 'ESP32', 'Arduino', 'Raspberry Pi', 'Serial Communication', 'Sensors'],
  },
  {
    title: 'AI / ML',
    color: 'text-[#D4D4D8]',
    borderColor: 'border-[#D4D4D8]/20',
    items: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'LLMs', 'RAG', 'AI Agents', 'Scikit-learn', 'Gemini API', 'Ollama'],
  },
  {
    title: 'Software & Web',
    color: 'text-[#E03C45]',
    borderColor: 'border-[#E03C45]/20',
    items: ['Python', 'Flask', 'React', 'Vite', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'Tools & Platforms',
    color: 'text-[#6B7280]',
    borderColor: 'border-[#6B7280]/20',
    items: ['AWS', 'MATLAB', 'COMSOL', 'Power BI', 'Git'],
  },
];

export function TechnicalSkillsSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#0C0C0E]">
      <div className="container mx-auto px-4 sm:px-6">

        <div className="mb-10 sm:mb-14">
          <h2 className="font-heading uppercase text-3xl md:text-4xl text-[#F4F4F5] inline-block border-b-2 border-[#E03C45] pb-2">
            TECHNICAL SKILLS
          </h2>
          <p className="font-body text-[#6B7280] mt-4 text-base sm:text-lg">
            Full-stack engineering across AI, embedded systems, and robotics.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
          {skillCategories.map((cat, idx) => (
            <div
              key={idx}
              className="bg-[#141417] border border-[#27272C] rounded-xl p-5 sm:p-6"
            >
              <div className={`font-label text-xs tracking-widest uppercase mb-3 sm:mb-4 ${cat.color}`}>
                {cat.title}
              </div>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {cat.items.map((item, iIdx) => (
                  <span
                    key={iIdx}
                    className={`font-label text-xs text-[#F4F4F5] border ${cat.borderColor} bg-[#0C0C0E] px-2.5 py-1 rounded-md`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
