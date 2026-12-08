import React, { useState, useRef } from 'react';
import { ArrowLeft, ArrowUpRight, ChevronDown, Check, Copy, Send } from 'lucide-react';

interface CareersProps {
  onBackHome: () => void;
}

type Department = 'All' | 'Engineering' | 'Design' | 'Growth';

interface Role {
  id: string;
  title: string;
  department: Exclude<Department, 'All'>;
  location: string;
  type: string;
  experience: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

const openRoles: Role[] = [
  {
    id: 'frontend-engineer',
    title: 'Frontend Engineer',
    department: 'Engineering',
    location: 'Remote / Hybrid',
    type: 'Full-Time',
    experience: '1–3 Years',
    summary:
      'Build high-speed web applications, fluid motion interfaces, and clean React/TypeScript architectures for ambitious digital brands.',
    responsibilities: [
      'Architect responsive, sub-second interfaces in React, TypeScript, and Tailwind CSS',
      'Translate editorial design systems into pixel-accurate interactive components',
      'Optimize bundle performance, asset delivery, and compositor-only animations',
      'Collaborate directly with founders and designers from concept to launch',
    ],
    requirements: [
      'Strong command of React, TypeScript, modern CSS, and browser rendering performance',
      'Sharp eye for typography, spacing, and interaction detail',
      'Portfolio or live links to production websites you built',
    ],
  },
  {
    id: 'fullstack-developer',
    title: 'Full-Stack Developer',
    department: 'Engineering',
    location: 'Remote / Hybrid',
    type: 'Full-Time',
    experience: '2–4 Years',
    summary:
      'Engineer end-to-end web platforms, resilient APIs, and scalable cloud deployments powering client business systems.',
    responsibilities: [
      'Design and ship reliable backend APIs, database schemas, and authentication flows',
      'Build cohesive frontend dashboards and high-conversion web experiences',
      'Maintain clean code standards, automated deployments, and uptime reliability',
    ],
    requirements: [
      'Production experience with Node.js, TypeScript, React/Next.js, and SQL or NoSQL databases',
      'Comfort owning features independently from technical scoping to deployment',
      'Clear written communication and pragmatic engineering judgment',
    ],
  },
  {
    id: 'ui-ux-brand-designer',
    title: 'UI/UX & Brand Designer',
    department: 'Design',
    location: 'Remote',
    type: 'Full-Time / Contract',
    experience: '1–3 Years',
    summary:
      'Shape minimalist visual identities, high-converting web layouts, and cohesive design systems for modern companies.',
    responsibilities: [
      'Lead visual direction and interface design in Figma for web platforms and brand refreshes',
      'Establish clean typographic hierarchies, grid systems, and reusable component libraries',
      'Work closely with engineers during implementation to preserve craft and visual precision',
    ],
    requirements: [
      'Demonstrated portfolio of clean, modern web interfaces and brand identity work',
      'Mastery of Figma, layout geometry, color restraint, and responsive design',
      'Ability to explain design decisions clearly around user goals',
    ],
  },
  {
    id: 'motion-video-editor',
    title: 'Motion & Visual Editor',
    department: 'Design',
    location: 'Remote',
    type: 'Contract / Project-Based',
    experience: '1+ Years',
    summary:
      'Craft crisp brand reels, web hero sequences, and kinetic product storytelling tailored for high-impact digital launches.',
    responsibilities: [
      'Produce short-form visual narratives, hero loops, and motion assets for web and social',
      'Align pacing, typography, and sound design with each client brand identity',
      'Deliver web-optimized video and motion exports for fast streaming performance',
    ],
    requirements: [
      'Proficiency in After Effects, Premiere Pro, or DaVinci Resolve',
      'Strong sense of modern minimalist pacing, framing, and clean motion curves',
      'Showreel featuring commercial, tech, or brand-focused edits',
    ],
  },
  {
    id: 'growth-client-strategist',
    title: 'Growth & Client Strategist',
    department: 'Growth',
    location: 'Remote',
    type: 'Full-Time',
    experience: '1–3 Years',
    summary:
      'Partner with prospective clients, scope digital engagements, and expand Brixel Tech’s presence across high-growth sectors.',
    responsibilities: [
      'Identify and nurture client partnerships for web design, development, and creative studio engagements',
      'Translate business goals into clear project proposals and structured timelines',
      'Coordinate smoothly between clients and the Brixel delivery team',
    ],
    requirements: [
      'Strong communication, discovery, and proposal-writing skills',
      'Understanding of web development, branding, and digital business needs',
      'Self-driven mindset with consistent follow-through',
    ],
  },
];

const departments: Department[] = ['All', 'Engineering', 'Design', 'Growth'];

const Careers: React.FC<CareersProps> = ({ onBackHome }) => {
  const [selectedDept, setSelectedDept] = useState<Department>('All');
  const [expandedRoleId, setExpandedRoleId] = useState<string | null>(null);

  // Application form state
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [selectedRole, setSelectedRole] = useState<string>(openRoles[0].title);
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [coverNote, setCoverNote] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const applyRef = useRef<HTMLDivElement>(null);

  const filteredRoles =
    selectedDept === 'All'
      ? openRoles
      : openRoles.filter((role) => role.department === selectedDept);

  const handleToggleRole = (id: string) => {
    setExpandedRoleId((prev) => (prev === id ? null : id));
  };

  const handleApplyClick = (roleTitle: string) => {
    setSelectedRole(roleTitle);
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

    if (!trimmedName || !trimmedEmail || !trimmedPortfolio) {
      setFormError('Please fill in your name, email address, and portfolio or profile link.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError('');

    const subject = `Career Application: ${selectedRole} — ${trimmedName}`;
    const body = [
      `Position: ${selectedRole}`,
      `Full Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      `Portfolio / Profile: ${trimmedPortfolio}`,
      '',
      'About Me / Note:',
      trimmedNote || 'N/A',
    ].join('\n');

    window.location.href = `mailto:brixeltech@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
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
                {filteredRoles.length} {filteredRoles.length === 1 ? 'role' : 'roles'} currently accepting applications
              </p>
            </div>

            {/* Interactive Department Filter */}
            <div
              role="tablist"
              aria-label="Filter roles by department"
              className="inline-flex items-center gap-1 p-1 bg-black/40 backdrop-blur-md border border-white/10 rounded-lg self-start md:self-auto"
            >
              {departments.map((dept) => {
                const isActive = selectedDept === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedDept(dept)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white text-black'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {dept === 'All' ? 'All Roles' : dept}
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
                      <div className="flex flex-wrap items-center gap-2 text-xs text-white/55 mt-1.5">
                        <span>{role.department}</span>
                        <span aria-hidden="true">·</span>
                        <span>{role.location}</span>
                        <span aria-hidden="true">·</span>
                        <span>{role.type}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{role.experience}</span>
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
                        <button
                          type="button"
                          onClick={() => handleApplyClick(role.title)}
                          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-500 text-white text-xs font-bold tracking-[0.14em] uppercase rounded-md transition-colors duration-200 w-full sm:w-auto whitespace-nowrap shrink-0"
                        >
                          <span>Apply for this Role</span>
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
                  Do not see your exact title listed? Select <strong className="text-white font-semibold">General Application</strong> and share your best work. We review every submission directly—no automated resume filters.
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
                  You can also share your work with us on{' '}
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
                      Your application for <span className="text-white font-medium">{selectedRole}</span> has been prepared for{' '}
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
                          placeholder="Alex Morgan"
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
                          placeholder="alex@domain.com"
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
                          <option value="General Application" className="bg-[#0a0a0c] text-white">
                            General Application
                          </option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="career-portfolio"
                          className="block text-xs font-medium text-white/75 mb-2"
                        >
                          Portfolio, GitHub, or LinkedIn URL
                        </label>
                        <input
                          id="career-portfolio"
                          type="url"
                          value={portfolioUrl}
                          onChange={(e) => setPortfolioUrl(e.target.value)}
                          placeholder="https://github.com/username"
                          required
                          className="w-full bg-black/50 border border-white/15 rounded-md py-3 px-4 text-sm text-white placeholder-white/35 focus:border-white/50 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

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
                        placeholder="Share a quick note about what you build best and links to projects you are proud of..."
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
