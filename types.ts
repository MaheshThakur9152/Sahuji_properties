export interface Property {
  id: string;
  title: string;
  location: string;
  price: string;
  bhk: string;
  area: string;
  image: string;
  builder: string;
  tags?: string[];
  isNew?: boolean;
}

export interface Developer {
  id: string;
  name: string;
  logo: string;
  estYear: number;
  totalProjects: number;
  description: string;
}

export interface InsightMetric {
  name: string;
  value: number;
  fullMark: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum LoadingState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}