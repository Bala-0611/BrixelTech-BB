import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { APPLY_FORM_URL } from './careersData';

interface InternshipCardProps {
  badge: string;
  secondaryLabel?: string;
  title: string;
  description: string;
  skills: string[];
  skillsHeading?: string;
  children?: React.ReactNode;
}

const InternshipCard: React.FC<InternshipCardProps> = ({
  badge,
  secondaryLabel,
  title,
  description,
  skills,
  skillsHeading = 'Skills',
  children,
}) => {
  return (
    <div className="group relative bg-[#070709]/80 backdrop-blur-md p-3.5 md:p-8 rounded-xl md:rounded-2xl border border-white/10 hover:border-red-500/30 hover:bg-gradient-to-br hover:from-red-500/[0.03] hover:to-transparent transition-all duration-300 shadow-xl flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-2 md:mb-4">
          <span className="text-[9px] md:text-[11px] font-mono tracking-[0.12em] md:tracking-[0.18em] text-[#ef4444] bg-[#ef4444]/10 px-2 md:px-3 py-0.5 md:py-1 rounded-full uppercase font-bold border border-[#ef4444]/20">
            {badge}
          </span>
          {secondaryLabel && (
            <span className="hidden md:inline text-[11px] font-mono text-white/40 uppercase tracking-wider">
              {secondaryLabel}
            </span>
          )}
        </div>

        <h3 className="text-sm md:text-xl lg:text-2xl font-bold text-white mb-1.5 md:mb-3 tracking-tight leading-snug group-hover:text-red-400 transition-colors duration-200">
          {title}
        </h3>

        <p className="text-white/65 text-[11px] md:text-sm leading-snug md:leading-relaxed mb-3 md:mb-6 line-clamp-2 md:line-clamp-none">
          {description}
        </p>

        {children}

        <div className="mb-3 md:mb-6">
          <h4 className="hidden md:block text-[10px] font-mono tracking-[0.18em] uppercase text-white/45 mb-2.5">
            {skillsHeading}
          </h4>
          <div className="flex flex-wrap gap-1 md:gap-2">
            {skills.map((skill, idx) => (
              <span
                key={skill}
                className={`${idx >= 3 ? 'hidden md:inline-flex' : 'inline-flex'} text-[9px] md:text-xs font-mono text-white/75 bg-white/[0.04] border border-white/10 px-1.5 md:px-2.5 py-0.5 md:py-1 rounded md:rounded-md`}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-2.5 md:pt-4 border-t border-white/10">
        <a
          href={APPLY_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-1.5 md:gap-2 px-2.5 md:px-5 py-2 md:py-3 bg-red-600 hover:bg-red-500 text-white text-[10px] md:text-xs font-bold tracking-[0.12em] md:tracking-[0.14em] uppercase rounded-md transition-colors duration-200"
        >
          <span>Apply Now</span>
          <ArrowUpRight className="w-3.5 h-3.5 md:w-4 md:h-4" />
        </a>
      </div>
    </div>
  );
};

export default React.memo(InternshipCard);
