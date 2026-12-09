import React from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  Info,
  Sparkles,
} from 'lucide-react';
import {
  APPLY_FORM_URL,
  comparisonData,
  evaluationCriteria,
  learningDomains,
  placementProcessSteps,
  placementRoles,
} from './careers/careersData';
import LearningDomainCard from './careers/LearningDomainCard';
import PlacementRoleCard from './careers/PlacementRoleCard';
import CareersFAQ from './careers/CareersFAQ';

interface CareersProps {
  onBackHome: () => void;
}

interface CategoryHeaderProps {
  icon: React.ReactNode;
  eyebrow: string;
  title: string;
  description: string;
  countBadge: string;
}

const CategoryHeader: React.FC<CategoryHeaderProps> = ({
  icon,
  eyebrow,
  title,
  description,
  countBadge,
}) => (
  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-8 md:mb-10">
    <div className="max-w-2xl">
      <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.18em] text-red-500 uppercase mb-2 md:mb-3">
        {icon}
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-2xl md:text-4xl font-black tracking-tight text-white">{title}</h2>
      <p className="text-sm md:text-base text-white/65 mt-2 md:mt-3 leading-relaxed">
        {description}
      </p>
    </div>
    <span className="text-xs font-mono text-white/50 bg-black/40 border border-white/10 px-3.5 py-2 rounded-lg self-start md:self-auto whitespace-nowrap">
      {countBadge}
    </span>
  </div>
);

const comparisonTracks = [
  {
    key: 'learning',
    subtitle: 'Skill Building Track',
    title: 'Learning Internship',
    points: comparisonData.learning,
    borderClass: 'border-blue-500/15 hover:border-blue-500/30',
    iconBoxClass: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
    subtitleClass: 'text-blue-400',
    checkClass: 'text-blue-400',
    icon: <Sparkles className="w-5 h-5" />,
  },
  {
    key: 'placement',
    subtitle: 'Industry Experience Track',
    title: 'Internship with Placement',
    points: comparisonData.placement,
    borderClass: 'border-red-500/20 hover:border-red-500/40',
    iconBoxClass: 'bg-red-500/10 border-red-500/20 text-red-400',
    subtitleClass: 'text-red-400',
    checkClass: 'text-red-500',
    icon: <Briefcase className="w-5 h-5" />,
  },
] as const;

const Careers: React.FC<CareersProps> = ({ onBackHome }) => {
  return (
    <div className="min-h-screen text-white pt-8 pb-24 relative overflow-hidden">
      {/* Subtle Background Ambient Glows matching existing site */}
      <div className="absolute top-[8%] left-[-10%] w-[420px] h-[420px] bg-red-500/[0.03] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[45%] right-[-10%] w-[420px] h-[420px] bg-blue-500/[0.02] rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-12 max-w-6xl relative z-10">
        {/* Top Back Navigation */}
        <div className="mb-10">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-white/60 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40 rounded py-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
        </div>

        {/* 1. Introduction Section */}
        <section className="pb-16 border-b border-white/10 text-center max-w-3xl mx-auto">
          <span className="text-[11px] font-mono tracking-[0.2em] text-[#ef4444] bg-[#ef4444]/10 px-3 py-1 rounded-full uppercase font-bold border border-[#ef4444]/20">
            Careers at BrixelTech
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight mt-5">
            Build Your Career With BrixelTech
          </h1>
          <p className="text-base md:text-lg text-white/70 mt-5 leading-relaxed">
            Explore internship opportunities designed to help you develop practical skills, gain industry experience and work on real-world projects.
          </p>
        </section>

        {/* 2. Category 1: Internship with Placement Opportunity */}
        <section className="py-12 md:py-16 border-b border-white/10">
          <CategoryHeader
            icon={<Briefcase className="w-4 h-4" />}
            eyebrow="Category 01"
            title="Internship with Placement Opportunity"
            description="An opportunity to gain practical industry experience, develop individual projects and contribute to live projects while working towards potential placement opportunities."
            countBadge="3 Open Roles · 3 Months"
          />

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
            {placementRoles.map((role) => (
              <PlacementRoleCard key={role.id} role={role} />
            ))}
          </div>
        </section>

        {/* 3. Category 2: Learning Internship */}
        <section className="py-12 md:py-16 border-b border-white/10">
          <CategoryHeader
            icon={<BookOpen className="w-4 h-4" />}
            eyebrow="Category 02"
            title="Learning Internship"
            description="A structured learning internship designed for students and beginners to learn technologies, gain practical knowledge and develop projects in their selected domain."
            countBadge="6 Domains Available"
          />

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
            {learningDomains.map((domain, index) => (
              <LearningDomainCard key={domain.id} domain={domain} index={index} />
            ))}
          </div>
        </section>

        {/* 4. Placement Internship Process */}
        <section className="py-16 border-b border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-[11px] font-mono tracking-[0.2em] text-[#ef4444] bg-[#ef4444]/10 px-3 py-1 rounded-full uppercase font-bold border border-[#ef4444]/20">
                Program Roadmap
              </span>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white mt-4">
                Placement Internship Process
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-black/40 border border-white/10 rounded-lg self-start md:self-auto">
              <Clock className="w-4 h-4 text-red-500" />
              <span className="text-xs font-mono font-bold tracking-wider uppercase text-white">
                Duration: 3 Months
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            {placementProcessSteps.map((item) => (
              <div
                key={item.step}
                className="bg-[#0c0c0e]/60 backdrop-blur-md border border-white/10 hover:border-white/20 rounded-2xl p-6 transition-all duration-300"
              >
                <span className="text-xs font-mono font-bold text-red-500 tracking-widest">
                  STEP {item.step}
                </span>
                <h3 className="text-lg font-bold text-white mt-2 mb-2">{item.title}</h3>
                <p className="text-sm text-white/65 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Evaluation Criteria & Important Clarification */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 bg-[#070709]/80 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8">
              <h3 className="text-lg font-bold text-white mb-2">Evaluation Criteria</h3>
              <p className="text-xs text-white/55 mb-5">
                Performance is reviewed throughout the three-month period across five core pillars:
              </p>
              <ul className="space-y-3">
                {evaluationCriteria.map((criterion) => (
                  <li key={criterion} className="flex items-center gap-3 text-sm text-white/85">
                    <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0" />
                    <span>{criterion}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 bg-[#070709]/80 backdrop-blur-md border border-red-500/25 rounded-2xl p-6 md:p-8 flex flex-col justify-center">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0 text-red-400">
                  <Info className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono tracking-[0.18em] uppercase text-red-400 font-bold">
                    Important Clarification
                  </span>
                  <h3 className="text-lg font-bold text-white mt-1 mb-2">
                    Performance-Based Placement Policy
                  </h3>
                  <p className="text-sm md:text-base text-white/75 leading-relaxed">
                    Placement is not guaranteed to every intern. Placement opportunities are provided only to candidates who demonstrate satisfactory performance and meet company expectations after the three-month internship.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Learning Internship vs Placement Internship */}
        <section className="py-16 border-b border-white/10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-mono tracking-[0.2em] text-[#ef4444] bg-[#ef4444]/10 px-3 py-1 rounded-full uppercase font-bold border border-[#ef4444]/20">
              Track Comparison
            </span>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white mt-4">
              Learning Internship vs Placement Internship
            </h2>
            <p className="text-sm md:text-base text-white/65 mt-3">
              Choose the track that aligns with your current experience level and career goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {comparisonTracks.map((track) => (
              <div
                key={track.key}
                className={`bg-[#070709]/80 backdrop-blur-md p-6 md:p-8 rounded-2xl border ${track.borderClass} transition-all duration-300 shadow-xl`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center ${track.iconBoxClass}`}
                  >
                    {track.icon}
                  </div>
                  <div>
                    <span className={`text-[10px] font-mono uppercase tracking-widest ${track.subtitleClass}`}>
                      {track.subtitle}
                    </span>
                    <h3 className="text-xl font-bold text-white">{track.title}</h3>
                  </div>
                </div>
                <ul className="space-y-3.5">
                  {track.points.map((point) => (
                    <li key={point} className="flex items-center gap-3 text-sm md:text-base text-white/80">
                      <CheckCircle2 className={`w-4 h-4 shrink-0 ${track.checkClass}`} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Application Information Section */}
        <section className="py-16 border-b border-white/10">
          <div className="bg-black/35 backdrop-blur-lg border border-white/10 rounded-2xl p-8 md:p-12 text-center max-w-4xl mx-auto">
            <span className="text-[11px] font-mono tracking-[0.2em] text-[#ef4444] bg-[#ef4444]/10 px-3 py-1 rounded-full uppercase font-bold border border-[#ef4444]/20">
              Official Application
            </span>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white mt-4">
              Ready to Apply?
            </h2>
            <p className="text-sm md:text-base text-white/70 mt-4 max-w-2xl mx-auto leading-relaxed">
              Choose your preferred internship domain or placement opportunity and submit your application through our official application form.
            </p>
            <div className="mt-8">
              <a
                href={APPLY_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-red-600 hover:bg-red-500 text-white text-xs font-bold tracking-[0.16em] uppercase rounded-md transition-colors duration-200 shadow-lg"
              >
                <span>Apply Now</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* 7. FAQ Section */}
        <CareersFAQ />
      </div>
    </div>
  );
};

export default Careers;
