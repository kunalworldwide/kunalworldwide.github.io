export interface TalkData {
  id: string;
  title: string;
  event: string;
  format: string;
  date: string;
  location: string;
  categories: string[];
  slides?: string;
  video?: string;
}

export type TalkView = 'grid' | 'timeline' | 'map';
