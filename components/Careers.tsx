import React, { useState, useRef } from 'react';
import { ArrowLeft, ArrowUpRight, ChevronDown, Check, Copy, Send } from 'lucide-react';

interface CareersProps {
  onBackHome: () => void;
}

type RoleFilter = 'All' | 'Internship' | 'Full-Time';
type InternshipDuration = '1 Month' | '2 Months' | '3 Months';

interface Role {
  id: string;
  title: string;
  category: Exclude<RoleFilter, 'All'>;
  department: string;
  location: string;
  compensation: string;
  durationNote: string;
  isInternship: boolean;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

const openRoles: Role[] = [
  {
    id: 'full-stack-developer-internship',
    title: 'Full Stack Developer Internship',
    category: 'Internship',
    department: 'Engineering',
    location: 'Remote',
    compensation: 'Unpaid (No Stipend)',
    durationNote: '1 / 2 / 3 Months (Flexible)',
    isInternship: true,
    summary:
      'Hands-on full-stack development internship working directly on live web applications, modern React interfaces, and backend APIs. Choose a 1-month, 2-month, or 3-month duration based on your preference.',
    responsibilities: [
      'Build responsive frontend interfaces using React, TypeScript, and Tailwind CSS',
      'Develop and integrate backend APIs, databases, and authentication workflows',
      'Collaborate directly with the core engineering team on production builds',
      'Participate in code reviews, testing, and performance optimization',
    ],
    requirements: [
      'Foundational knowledge of HTML, CSS, JavaScript/TypeScript, and React or Node.js',
      'Strong willingness to learn, ship clean code, and meet project milestones',
      'Flexible duration commitment: 1 Month, 2 Months, or 3 Months based on your schedule',
      'Note: This is an unpaid learning & hands-on project internship (No Stipend)',
    ],
  },
  {
    id: 'business-development-associate',
    title: 'Business Development Associate (BDA)',
    category: 'Full-Time',
    department: 'Business Development',
    location: 'Remote / Hybrid',
    compensation: 'Target-Based Salary',
    durationNote: 'Full time',
    isInternship: false,
    summary:
      'Full-time Business Development Associate role focused on client acquisition, outbound outreach, pitching Brixel Tech digital services, and closing business deals with a target-based salary structure.',
    responsibilities: [
      'Identify, prospect, and reach out to potential business clients across target industries',
      'Pitch Brixel Tech web development, branding, and digital solutions clearly to decision-makers',
      'Manage client conversations from initial discovery through proposal and deal closing',
      'Consistently achieve monthly sales and revenue targets',
    ],
    requirements: [
      'Strong verbal and written communication, persuasion, and client relationship skills',
      'Self-motivated, target-driven mindset with consistent follow-through',
      'Basic understanding of websites, branding, and digital services for businesses',
      'Compensation is structured as a target-based salary linked to closed business',
    ],
  },
];

const filterOptions: RoleFilter[] = ['All', 'Internship', 'Full-Time'];
const durationOptions: InternshipDuration[] = ['1 Month', '2 Months', '3 Months'];

const Careers: React.FC<CareersProps> = ({ onBackHome }) => {
  const [selectedFilter, setSelectedFilter] = useState<RoleFilter>('All');
  const [expandedRoleId, setExpandedRoleId] = useState<string | null>(null);

  // Application form state
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [selectedRole, setSelectedRole] = useState<string>(openRoles[0].title);
  const [preferredDuration, setPreferredDuration] = useState<InternshipDuration>('1 Month');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [coverNote, setCoverNote] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const applyRef = useRef<HTMLDivElement>(null);

  const isInternshipSelected = selectedRole === openRoles[0].title;

  const filteredRoles =
    selectedFilter === 'All'
      ? openRoles
      : openRoles.filter((role) => role.category === selectedFilter);

  const handleToggleRole = (id: string) => {
    setExpandedRoleId((prev) => (prev === id ? null : id));
  };

  const handleApplyClick = (roleTitle: string, duration?: InternshipDuration) => {
    setSelectedRole(roleTitle);
    if (duration) {
      setPreferredDuration(duration);
    }
    setSubmitted(false);
    setFormError('');
    applyRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('brixeltech@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = applicantName.trim();
    const trimmedEmail = applicantEmail.trim();
    const trimmedPortfolio = portfolioUrl.trim();
    const trimmedNote = coverNote.trim();

    if (!trimmedName || !trimmedEmail) {
      setFormError('Please fill in your full name and email address.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError('');

    const subject = isInternshipSelected
      ? `Internship Application: ${selectedRole} (${preferredDuration}) — ${trimmedName}`
      : `Job Application: ${selectedRole} — ${trimmedName}`;

    const bodyLines = [
      `Position: ${selectedRole}`,
      ...(isInternshipSelected
        ? [
            `Preferred Duration: ${preferredDuration}`,
            `Stipend Acknowledgement: Unpaid (No Stipend)`,
          ]
        : [`Compensation Model: Target-Based Salary`]),
      `Full Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      `LinkedIn / GitHub / Portfolio: ${trimmedPortfolio || 'N/A'}`,
      '',
      'About Me / Note:',
      trimmedNote || 'N/A',
    ];

    window.location.href = `mailto:brixeltech@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen text-white pt-8 pb-24">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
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

        {/* Open Roles Section */}
        <section className="pb-20 border-b border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-red-500 uppercase mb-3">
                Careers at Brixel Tech
              </p>
              <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white">
                Open Positions
              </h1>
              <p className="text-sm text-white/60 mt-2">
                {filteredRoles.length} {filteredRoles.length === 1 ? 'position' : 'positions'} currently accepting applications
              </p>
            </div>

            {/* Interactive Role Filter */}
            <div
              role="tablist"
              aria-label="Filter positions"
              className="inline-flex max-w-full items-center gap-1 p-1 bg-black/40 backdrop-blur-md border border-white/10 rounded-lg self-start md:self-auto"
            >
              {filterOptions.map((option) => {
                const isActive = selectedFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedFilter(option)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white text-black'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {option === 'All' ? 'All Roles' : option}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Roles Accordion List */}
          <div className="bg-black/30 backdrop-blur-lg border border-white/10 rounded-2xl divide-y divide-white/10 px-6 sm:px-8">
            {filteredRoles.map((role) => {
              const isExpanded = expandedRoleId === role.id;
              return (
                <div key={role.id} className="py-6 transition-colors">
                  <button
                    type="button"
                    onClick={() => handleToggleRole(role.id)}
                    aria-expanded={isExpanded}
                    className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40 rounded"
                  >
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-red-400 transition-colors duration-200">
                        {role.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-white/60 mt-1.5">
                        <span className="text-red-400 font-medium">{role.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{role.location}</span>
                        <span aria-hidden="true">·</span>
                        <span>{role.durationNote}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-white/85 font-medium">{role.compensation}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-xs font-semibold tracking-wider uppercase text-white/60 group-hover:text-white shrink-0">
                      <span>{isExpanded ? 'Hide Details' : 'View Role'}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180 text-red-500' : ''
                        }`}
                      />
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8">
                      <div className="lg:col-span-8 space-y-6">
                        <p className="text-[15px] text-white/75 leading-relaxed">
                          {role.summary}
                        </p>

                        {/* Duration Selector inside Internship Role Details */}
                        {role.isInternship && (
                          <div className="space-y-2.5">
                            <h4 className="text-xs font-semibold tracking-wider uppercase text-white/50">
                              Select Preferred Duration
                            </h4>
                            <div className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-black/40 border border-white/10 rounded-lg">
                              {durationOptions.map((duration) => {
                                const isSelected = preferredDuration === duration;
                                return (
                                  <button
                                    key={duration}
                                    type="button"
                                    onClick={() => setPreferredDuration(duration)}
                                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 ${
                                      isSelected
                                        ? 'bg-white text-black'
                                        : 'text-white/70 hover:text-white'
                                    }`}
                                  >
                                    {duration}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div>
                            <h4 className="text-xs font-semibold tracking-wider uppercase text-white/50 mb-3">
                              What You Will Do
                            </h4>
                            <ul className="space-y-2.5 text-sm text-white/75 leading-relaxed">
                              {role.responsibilities.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2.5">
                                  <span className="text-red-500 mt-0.5">—</span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="text-xs font-semibold tracking-wider uppercase text-white/50 mb-3">
                              What We Look For
                            </h4>
                            <ul className="space-y-2.5 text-sm text-white/75 leading-relaxed">
                              {role.requirements.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2.5">
                                  <span className="text-white/40 mt-0.5">—</span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div className="lg:col-span-4 flex flex-col justify-between lg:items-end gap-4">
                        <div className="lg:text-right space-y-1">
                          <p className="text-xs uppercase tracking-wider text-white/45">
                            Compensation
                          </p>
                          <p className="text-sm font-semibold text-white">
                            {role.compensation}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            handleApplyClick(
                              role.title,
                              role.isInternship ? preferredDuration : undefined
                            )
                          }
                          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-500 text-white text-xs font-bold tracking-[0.14em] uppercase rounded-md transition-colors duration-200 w-full sm:w-auto whitespace-nowrap shrink-0"
                        >
                          <span>
                            {role.isInternship
                              ? `Apply (${preferredDuration})`
                              : 'Apply for this Role'}
                          </span>
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Application Form Section */}
        <section ref={applyRef} className="pt-20 scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Editorial Context */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white">
                  Submit Your Application
                </h2>
                <p className="text-[15px] text-white/65 leading-relaxed mt-4">
                  Choose your position below and submit your details directly. For the Full Stack Developer Internship, select your preferred 1, 2, or 3-month duration.
                </p>
              </div>

              <div className="pt-8 border-t border-white/10 space-y-4">
                <p className="text-xs font-medium tracking-wider uppercase text-white/45">
                  Direct Hiring Desk
                </p>
                <div className="flex items-center justify-between gap-4 py-3 px-4 bg-black/35 backdrop-blur-md border border-white/10 rounded-lg">
                  <span className="text-sm font-mono text-white/85 truncate">
                    brixeltech@gmail.com
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-white/60 hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-xs text-white/55 leading-relaxed">
                  You can also connect with us on{' '}
                  <a
                    href="https://www.instagram.com/brixeltech/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/85 hover:text-white underline underline-offset-4"
                  >
                    Instagram
                  </a>{' '}
                  or{' '}
                  <a
                    href="https://www.linkedin.com/in/brixel-tech-83855a387/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/85 hover:text-white underline underline-offset-4"
                  >
                    LinkedIn
                  </a>
                  .
                </p>
              </div>
            </div>

            {/* Right Application Form */}
            <div className="lg:col-span-7">
              <div className="bg-black/30 backdrop-blur-lg border border-white/10 rounded-2xl p-6 sm:p-10">
                {submitted ? (
                  <div className="py-8 space-y-5">
                    <div className="inline-flex items-center gap-2 text-emerald-400 text-sm font-semibold">
                      <Check className="w-4 h-4" />
                      <span>Application Draft Opened in Your Email Client</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white">
                      Thank you, {applicantName}.
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed max-w-lg">
                      Your application for{' '}
                      <span className="text-white font-medium">
                        {selectedRole}
                        {isInternshipSelected ? ` (${preferredDuration})` : ''}
                      </span>{' '}
                      has been prepared for{' '}
                      <span className="font-mono text-white">brixeltech@gmail.com</span>. Hit send in your email app (and feel free to attach your resume PDF).
                    </p>
                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setApplicantName('');
                          setApplicantEmail('');
                          setPortfolioUrl('');
                          setCoverNote('');
                        }}
                        className="px-5 py-2.5 bg-white text-black text-xs font-bold tracking-wider uppercase rounded-md hover:bg-neutral-200 transition-colors"
                      >
                        Apply for Another Role
                      </button>
                      <button
                        type="button"
                        onClick={onBackHome}
                        className="px-5 py-2.5 border border-white/15 text-white/80 hover:text-white hover:border-white/30 text-xs font-semibold tracking-wider uppercase rounded-md transition-colors"
                      >
                        Return to Home
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                    {formError && (
                      <div
                        role="alert"
                        className="px-4 py-3 text-xs font-medium text-red-300 bg-red-500/10 border border-red-500/25 rounded-md"
                      >
                        {formError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="career-name"
                          className="block text-xs font-medium text-white/75 mb-2"
                        >
                          Full Name
                        </label>
                        <input
                          id="career-name"
                          type="text"
                          value={applicantName}
                          onChange={(e) => setApplicantName(e.target.value)}
                          placeholder="Your Full Name"
                          required
                          className="w-full bg-black/50 border border-white/15 rounded-md py-3 px-4 text-sm text-white placeholder-white/35 focus:border-white/50 focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="career-email"
                          className="block text-xs font-medium text-white/75 mb-2"
                        >
                          Email Address
                        </label>
                        <input
                          id="career-email"
                          type="email"
                          value={applicantEmail}
                          onChange={(e) => setApplicantEmail(e.target.value)}
                          placeholder="you@domain.com"
                          required
                          className="w-full bg-black/50 border border-white/15 rounded-md py-3 px-4 text-sm text-white placeholder-white/35 focus:border-white/50 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="career-role"
                          className="block text-xs font-medium text-white/75 mb-2"
                        >
                          Position
                        </label>
                        <select
                          id="career-role"
                          value={selectedRole}
                          onChange={(e) => setSelectedRole(e.target.value)}
                          className="w-full bg-black/50 border border-white/15 rounded-md py-3 px-4 text-sm text-white focus:border-white/50 focus:outline-none transition-colors"
                        >
                          {openRoles.map((r) => (
                            <option key={r.id} value={r.title} className="bg-[#0a0a0c] text-white">
                              {r.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="career-portfolio"
                          className="block text-xs font-medium text-white/75 mb-2"
                        >
                          LinkedIn, GitHub, or Portfolio URL
                        </label>
                        <input
                          id="career-portfolio"
                          type="url"
                          value={portfolioUrl}
                          onChange={(e) => setPortfolioUrl(e.target.value)}
                          placeholder="https://github.com/username"
                          className="w-full bg-black/50 border border-white/15 rounded-md py-3 px-4 text-sm text-white placeholder-white/35 focus:border-white/50 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    {/* Preferred Duration selector shown for Internship */}
                    {isInternshipSelected && (
                      <div>
                        <span className="block text-xs font-medium text-white/75 mb-2">
                          Preferred Internship Duration (Unpaid / No Stipend)
                        </span>
                        <div className="grid grid-cols-3 gap-2">
                          {durationOptions.map((duration) => {
                            const isSelected = preferredDuration === duration;
                            return (
                              <button
                                key={duration}
                                type="button"
                                onClick={() => setPreferredDuration(duration)}
                                className={`py-2.5 px-3 text-xs font-semibold rounded-md border transition-colors duration-200 whitespace-nowrap ${
                                  isSelected
                                    ? 'bg-white text-black border-white'
                                    : 'bg-black/40 text-white/75 border-white/15 hover:border-white/35 hover:text-white'
                                }`}
                              >
                                {duration}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="career-note"
                        className="block text-xs font-medium text-white/75 mb-2"
                      >
                        Brief Introduction
                      </label>
                      <textarea
                        id="career-note"
                        rows={4}
                        value={coverNote}
                        onChange={(e) => setCoverNote(e.target.value)}
                        placeholder={
                          isInternshipSelected
                            ? 'Tell us about your skills, tech stack, and what you want to build during the internship...'
                            : 'Tell us about your sales or client outreach experience and why you want to join as a BDA...'
                        }
                        className="w-full bg-black/50 border border-white/15 rounded-md py-3 px-4 text-sm text-white placeholder-white/35 focus:border-white/50 focus:outline-none transition-colors"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2.5 bg-white text-black hover:bg-neutral-200 text-xs font-bold tracking-[0.16em] uppercase py-4 px-8 rounded-md transition-colors duration-200"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Submit Application via Email</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Careers;
