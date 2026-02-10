
import { ExperienceItem } from './types';

export const INITIAL_ITEMS: ExperienceItem[] = [
  {
    id: '1',
    name: 'Welcoming Archway',
    description: 'A grand entrance featuring custom sustainable wood structures, draped with linen and adorned with native desert flora.',
    image: 'https://images.unsplash.com/photo-1519167758481-83f29da8c8e0?w=800&auto=format',
    coverPhoto: 'https://images.unsplash.com/photo-1519167758481-83f29da8c8e0?w=1200&auto=format',
    category: 'architecture',
    subItems: []
  },
  {
    id: '2',
    name: 'Boho Tents',
    description: 'Five luxurious relaxation units equipped with plush cushions, low tables, and ambient lighting.',
    image: 'https://images.unsplash.com/photo-1504593811423-6dd665756598?w=800&auto=format',
    coverPhoto: 'https://images.unsplash.com/photo-1504593811423-6dd665756598?w=1200&auto=format',
    category: 'relaxation',
    subItems: []
  },
  {
    id: '8',
    name: 'Games Arena',
    description: 'Interactive entertainment zone featuring high-quality Table Football, Table Tennis, Giant Soccer, and more.',
    image: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=800&auto=format',
    coverPhoto: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=1200&auto=format',
    category: 'entertainment',
    subItems: [
      {
        id: '8-1',
        name: 'Table Football',
        description: 'Professional-grade foosball table with smooth action.',
        image: 'https://images.unsplash.com/photo-1534158914592-062992fbe900?w=400'
      },
      {
        id: '8-2',
        name: 'Table Tennis',
        description: 'Full-size table tennis setup with premium paddles.',
        image: 'https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=400'
      }
    ]
  }
];

export const CATEGORIES: { value: string; label: string }[] = [
  { value: 'architecture', label: 'Architecture' },
  { value: 'relaxation', label: 'Relaxation' },
  { value: 'ambiance', label: 'Ambiance' },
  { value: 'culinary', label: 'Culinary' },
  { value: 'gifts', label: 'Gifts' },
  { value: 'entertainment', label: 'Entertainment' },
  { value: 'interactive', label: 'Interactive' }
];
