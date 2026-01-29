export interface Project {
  id: string;
  title: string;
  category: 'video' | 'photo' | 'branding' | 'billboard' | 'animation';
  description: string;
  client: string;
  year: number;
  thumbnail: string;
  images?: string[];
  videoUrl?: string;
  services: string[];
  featured: boolean;
}