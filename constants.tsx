
import React from 'react';
import { 
  Instagram, 
  Linkedin, 
  Music2, 
  MessageSquare, 
  Zap, 
  Cpu, 
  Camera, 
  Video,
  Search,
  Settings,
  Image as ImageIcon
} from 'lucide-react';
import { CaseStudy, Service } from './types';

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: '01',
    title: 'NEON VELOCITY',
    platform: 'TIKTOK / REELS',
    metrics: '+340% GROWTH',
    industry: 'AUTOMOTIVE',
    thumbnail: 'https://picsum.photos/id/10/1200/1600',
    accent: '#D4FF3F'
  },
  {
    id: '02',
    title: 'SILICA VOGUE',
    platform: 'INSTAGRAM',
    metrics: '2.4M IMPRESSIONS',
    industry: 'FASHION',
    thumbnail: 'https://picsum.photos/id/20/1200/1600',
    accent: '#2E5BFF'
  },
  {
    id: '03',
    title: 'QUANTUM REACH',
    platform: 'LINKEDIN',
    metrics: '+180% B2B LEADS',
    industry: 'TECH',
    thumbnail: 'https://picsum.photos/id/30/1200/1600',
    accent: '#FF4D4D'
  }
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Content Strategy',
    description: 'Data-driven narratives that align with your brand DNA and market psychology.',
    icon: 'Zap'
  },
  {
    id: 's2',
    title: 'Community Management',
    description: 'Transforming followers into active advocates through hyper-responsive engagement.',
    icon: 'MessageSquare'
  },
  {
    id: 's3',
    title: 'Paid Social',
    description: 'Precision-targeted performance marketing that maximizes ROAS across all major platforms.',
    icon: 'Cpu'
  },
  {
    id: 's4',
    title: 'Short-form Video',
    description: 'Viral-optimized editing for TikTok, Reels, and Shorts designed for high retention.',
    icon: 'Video'
  }
];

export const PLATFORMS = [
  "INSTAGRAM", "TIKTOK", "LINKEDIN", "THREADS", "X", "YOUTUBE", "SNAPCHAT"
];

export const ICON_MAP: Record<string, React.ReactNode> = {
  Zap: <Zap size={24} />,
  MessageSquare: <MessageSquare size={24} />,
  Cpu: <Cpu size={24} />,
  Video: <Video size={24} />,
  Instagram: <Instagram size={24} />,
  Linkedin: <Linkedin size={24} />,
  Music2: <Music2 size={24} />,
  Search: <Search size={20} />,
  Settings: <Settings size={20} />,
  ImageIcon: <ImageIcon size={20} />,
  Camera: <Camera size={20} />
};
