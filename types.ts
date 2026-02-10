
export interface SubItem {
  id: string;
  name: string;
  description: string;
  image: string;
}

export type Category = 'architecture' | 'relaxation' | 'ambiance' | 'culinary' | 'gifts' | 'entertainment' | 'interactive';

export interface ExperienceItem {
  id: string;
  name: string;
  description: string;
  image: string;
  coverPhoto: string;
  category: Category;
  subItems: SubItem[];
}

export interface AppState {
  items: ExperienceItem[];
  darkMode: boolean;
}
