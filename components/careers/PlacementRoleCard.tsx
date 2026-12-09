import React from 'react';
import InternshipCard from './InternshipCard';
import type { PlacementRole } from './careersData';

interface PlacementRoleCardProps {
  role: PlacementRole;
}

const PlacementRoleCard: React.FC<PlacementRoleCardProps> = ({ role }) => (
  <InternshipCard
    badge="3 Months · Placement"
    title={role.title}
    description={role.description}
    skills={role.skills}
    skillsHeading="Required Skills"
  >
    <div className="hidden md:block mb-6">
      <h4 className="text-[10px] font-mono tracking-[0.18em] uppercase text-white/45 mb-3">
        Responsibilities
      </h4>
      <ul className="space-y-2 text-sm text-white/75 leading-relaxed">
        {role.responsibilities.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <span className="text-red-500 mt-0.5">—</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  </InternshipCard>
);

export default React.memo(PlacementRoleCard);
