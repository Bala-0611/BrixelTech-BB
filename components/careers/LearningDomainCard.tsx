import React from 'react';
import InternshipCard from './InternshipCard';
import type { LearningDomain } from './careersData';

interface LearningDomainCardProps {
  domain: LearningDomain;
  index: number;
}

const LearningDomainCard: React.FC<LearningDomainCardProps> = ({ domain, index }) => (
  <InternshipCard
    badge={`Track ${String(index + 1).padStart(2, '0')}`}
    secondaryLabel="Learning Internship"
    title={domain.title}
    description={domain.description}
    skills={domain.skills}
    skillsHeading="Skills & Technologies"
  />
);

export default React.memo(LearningDomainCard);
