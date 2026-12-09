import React, { useState } from 'react';
import PlusIcon from '../icons/PlusIcon';
import { careersFaqData } from './careersData';

const CareersFAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-16">
      <div className="text-center mb-12">
        <span className="text-[11px] font-mono tracking-[0.2em] text-[#ef4444] bg-[#ef4444]/10 px-3 py-1 rounded-full uppercase font-bold border border-[#ef4444]/20">
          FAQ
        </span>
        <h2 className="text-3xl md:text-4xl font-black text-white leading-tight mt-4 tracking-tight">
          Frequently Asked Questions
        </h2>
        <p className="text-base text-white/65 mt-3 max-w-2xl mx-auto">
          Quick answers about our internship programs, project structure, and application process.
        </p>
      </div>

      <div className="relative max-w-3xl mx-auto">
        <div className="relative flex flex-col bg-black/30 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden">
          {careersFaqData.map((item, index) => (
            <div key={item.question} className="border-b border-white/10 last:border-b-0">
              <button
                type="button"
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center text-left p-6 cursor-pointer gap-4"
                aria-expanded={activeIndex === index}
              >
                <h3 className="text-lg md:text-xl font-bold text-white">{item.question}</h3>
                <div className="text-white flex-shrink-0">
                  <PlusIcon open={activeIndex === index} />
                </div>
              </button>
              <div
                className={`overflow-hidden transition-[max-height,opacity] duration-500 ease-in-out ${
                  activeIndex === index ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-6">
                  <p className="text-white/80 text-sm md:text-base leading-relaxed">{item.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareersFAQ;
