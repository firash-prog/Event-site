
import React from 'react';
import { ExperienceItem } from '../types';
import ExperienceCard from './ExperienceCard';

interface Props {
  items: ExperienceItem[];
}

const ExperienceGrid: React.FC<Props> = ({ items }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
      {items.map((item, index) => (
        <ExperienceCard key={item.id} item={item} index={index} />
      ))}
    </div>
  );
};

export default ExperienceGrid;
