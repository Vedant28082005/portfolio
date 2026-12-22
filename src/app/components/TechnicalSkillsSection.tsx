import React from 'react';
import { Block } from './Block';

const skillCategories = [
  { title: 'Embedded & IoT', items: ['Embedded Systems', 'Embedded C', 'AVR C', 'ESP32', 'Arduino', 'Raspberry Pi', 'Serial Communication', 'Sensors'] },
  { title: 'AI / ML', items: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'LLMs', 'RAG', 'AI Agents', 'Scikit-learn', 'Gemini API', 'Ollama'] },
  { title: 'Software & Web', items: ['Python', 'Flask', 'React', 'Vite', 'JavaScript', 'HTML', 'CSS'] },
  { title: 'Tools & Platforms', items: ['AWS', 'MATLAB', 'COMSOL', 'Power BI', 'Git'] },
];

export function TechnicalSkillsSection() {
  return (
    <Block id="skills" title="Technical skills" tone="tint">
      <p className="font-body text-lg text-[#55555C] max-w-2xl mb-8">
        Full-stack engineering across AI, embedded systems, and robotics.
      </p>
      <div className="border-t border-[#141414]">
        {skillCategories.map((cat) => (
          <div key={cat.title} className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 py-5 border-b border-[#E5E2E2]">
            <h3 className="sm:col-span-4 font-display font-semibold text-[15px] text-[#C8102E]">{cat.title}</h3>
            <p className="sm:col-span-8 font-body text-[17px] leading-relaxed text-[#141414]">{cat.items.join(', ')}</p>
          </div>
        ))}
      </div>
    </Block>
  );
}
