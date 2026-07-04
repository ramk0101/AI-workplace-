export interface WorkspaceItem {
  id: string;
  name: string;
  description: string;
  url: string;
  iconName: string; // The Lucide React icon name
  category: 'ai' | 'developer' | 'job' | 'learning' | 'productivity' | 'social';
  tags: string[];
}

export type CategoryType = 'all' | 'favorites' | 'ai' | 'developer' | 'job' | 'learning' | 'productivity' | 'social';

export interface RecentActivity {
  itemId: string;
  timestamp: number;
}

export interface WorkspaceSettings {
  theme: 'dark' | 'light';
  accentColor: 'indigo' | 'cyan' | 'violet' | 'emerald' | 'rose' | 'amber';
  cardSize: 'compact' | 'comfortable' | 'spacious';
  animationsEnabled: boolean;
  blurIntensity: 'low' | 'medium' | 'high';
}

export interface WeatherData {
  temp: number;
  condition: string;
  icon: string;
  location: string;
}

export interface Quote {
  text: string;
  author: string;
}
