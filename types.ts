
export interface CaseStudy {
  id: string;
  title: string;
  platform: string;
  metrics: string;
  industry: string;
  thumbnail: string;
  accent: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export enum AIModelType {
  IMAGE_GEN = 'IMAGE_GEN',
  VIDEO_GEN = 'VIDEO_GEN',
  IMAGE_EDIT = 'IMAGE_EDIT',
  ANALYZE = 'ANALYZE',
  SEARCH = 'SEARCH'
}

declare global {
  /* Fix: Use the expected name 'AIStudio' for the interface to match environmental declarations */
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  interface Window {
    /* Fix: Added 'readonly' to match environmental modifiers and used 'AIStudio' type */
    readonly aistudio: AIStudio;
  }
}
