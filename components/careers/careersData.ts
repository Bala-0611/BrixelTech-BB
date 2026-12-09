export const APPLY_FORM_URL = 'https://forms.cloud.microsoft/r/mSzqfxWz63';

export interface LearningDomain {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface PlacementRole {
  id: string;
  title: string;
  description: string;
  responsibilities: string[];
  skills: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface CareersFAQItem {
  question: string;
  answer: string;
}

export const learningDomains: LearningDomain[] = [
  {
    id: 'frontend-development',
    title: 'Frontend Development',
    description:
      'Learn how to build responsive, accessible, and interactive user interfaces using modern web standards and component architectures.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'full-stack-development',
    title: 'Full Stack Development',
    description:
      'Gain end-to-end development skills covering client interfaces, server-side APIs, database modeling, and deployment workflows.',
    skills: ['React', 'Node.js', 'Express', 'TypeScript', 'SQL / NoSQL', 'REST APIs'],
  },
  {
    id: 'backend-development',
    title: 'Backend Development',
    description:
      'Focus on server logic, authentication, database performance, and building reliable APIs that power scalable web applications.',
    skills: ['Node.js', 'Python / Java', 'REST & GraphQL', 'PostgreSQL', 'MongoDB', 'Auth & Security'],
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    description:
      'Master user research, wireframing, visual hierarchy, and design systems to craft intuitive and engaging digital experiences.',
    skills: ['Figma', 'Wireframing', 'Prototyping', 'Design Systems', 'User Flows', 'Visual Design'],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    description:
      'Develop practical skills in cleaning datasets, uncovering trends, building dashboards, and turning raw data into actionable insights.',
    skills: ['Python', 'SQL', 'Excel', 'Power BI / Tableau', 'Data Cleaning', 'Visualization'],
  },
  {
    id: 'technical-research',
    title: 'Technical Research',
    description:
      'Explore emerging technologies, evaluate tools and architectures, and produce structured technical documentation and prototypes.',
    skills: ['System Analysis', 'Technical Writing', 'Benchmarking', 'Prototyping', 'Documentation', 'AI & Web Trends'],
  },
];

export const placementRoles: PlacementRole[] = [
  {
    id: 'full-stack-developer',
    title: 'Full Stack Developer',
    description:
      'Work across frontend and backend systems to build individual capstone projects and contribute features to live BrixelTech client applications.',
    responsibilities: [
      'Develop responsive UI components and connect them to backend APIs',
      'Build and test individual full-stack projects under mentor guidance',
      'Contribute bug fixes, features, and optimizations to live production projects',
      'Participate in code reviews, sprint check-ins, and technical documentation',
    ],
    skills: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'REST APIs', 'Git & GitHub'],
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    description:
      'Analyze business and product datasets, build clear reporting dashboards, and support data-driven decision making across live engagements.',
    responsibilities: [
      'Clean, structure, and validate datasets for reporting and analysis',
      'Create interactive dashboards and visual summaries for project stakeholders',
      'Complete individual analytical case studies and contribute to live data tasks',
      'Present findings clearly with actionable recommendations',
    ],
    skills: ['SQL', 'Python / Excel', 'Power BI / Tableau', 'Data Visualization', 'Statistical Analysis', 'Reporting'],
  },
  {
    id: 'business-development-associate',
    title: 'Business Development Associate (BDA)',
    description:
      'Support client outreach, lead qualification, proposal preparation, and partnership growth initiatives for BrixelTech digital services.',
    responsibilities: [
      'Research prospective clients and identify digital service opportunities',
      'Assist in preparing client proposals, pitch decks, and follow-up communications',
      'Coordinate between prospective clients and internal delivery teams',
      'Track outreach metrics, pipeline updates, and weekly growth targets',
    ],
    skills: ['Client Communication', 'Lead Generation', 'Market Research', 'Proposal Writing', 'CRM Basics', 'Negotiation'],
  },
];

export const placementProcessSteps: ProcessStep[] = [
  {
    step: '01',
    title: 'Application and Selection',
    description: 'Submit your application via our official form and complete the initial screening.',
  },
  {
    step: '02',
    title: 'Internship Onboarding',
    description: 'Get introduced to BrixelTech workflows, tools, expectations, and your project roadmap.',
  },
  {
    step: '03',
    title: 'Individual Project Development',
    description: 'Build an end-to-end individual project to demonstrate your core technical or business skills.',
  },
  {
    step: '04',
    title: 'Live Project Contribution',
    description: 'Collaborate with the team and contribute meaningful deliverables to real-world projects.',
  },
  {
    step: '05',
    title: 'Performance Evaluation',
    description: 'Receive structured feedback based on consistency, quality, and professional conduct.',
  },
  {
    step: '06',
    title: 'Placement Opportunity',
    description: 'Top-performing interns who meet company expectations are considered for placement.',
  },
];

export const evaluationCriteria: string[] = [
  'Punctuality',
  'Consistency',
  'Task completion',
  'Technical skills',
  'Professionalism',
];

export const comparisonData = {
  learning: [
    'Structured learning',
    'Domain-specific training',
    'Practical exercises',
    'Project development',
    'Skill enhancement',
  ],
  placement: [
    'Three-month internship',
    'Individual project development',
    'Live project experience',
    'Performance evaluation',
    'Potential placement opportunity',
  ],
};

export const careersFaqData: CareersFAQItem[] = [
  {
    question: 'How can I apply?',
    answer:
      'Click any "Apply Now" button on this page to open our official Microsoft Forms application. Fill in your details, select your preferred internship track or role, and upload your resume directly through the form.',
  },
  {
    question: 'What is the duration of the placement internship?',
    answer:
      'The Internship with Placement Opportunity runs for a duration of 3 months, covering onboarding, individual project development, live project contribution, and final performance evaluation.',
  },
  {
    question: 'Is placement guaranteed?',
    answer:
      'No. Placement is not guaranteed to every intern. Placement opportunities are provided only to candidates who demonstrate satisfactory performance and meet company expectations after the three-month internship.',
  },
  {
    question: 'Can I work on individual projects?',
    answer:
      'Yes. Both the Learning Internship and the 3-month Placement Internship include individual project development so you can apply what you learn, build your portfolio, and showcase your capabilities.',
  },
  {
    question: 'How will HR contact me?',
    answer:
      'Once your application is submitted through the official form, our HR team reviews your profile and contacts shortlisted candidates via the email address or phone number provided in the application form.',
  },
];
