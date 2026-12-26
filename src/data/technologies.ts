export type TechCategoryId =
  | 'frontend'
  | 'backend'
  | 'database'
  | 'ai-automation'
  | 'cloud';

export interface TechItem {
  id: string;
  name: string;
  category: TechCategoryId;
  summary: string;
}

export interface TechCategory {
  id: TechCategoryId;
  label: string;
  description: string;
}

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    description: 'Modern interfaces built for speed, accessibility, and clarity.',
  },
  {
    id: 'backend',
    label: 'Backend',
    description: 'Dependable server architecture and clean API ecosystems.',
  },
  {
    id: 'database',
    label: 'Database',
    description: 'Structured relational and document data foundations.',
  },
  {
    id: 'ai-automation',
    label: 'AI & Automation',
    description: 'Intelligent models and connected workflow orchestration.',
  },
  {
    id: 'cloud',
    label: 'Cloud & Infrastructure',
    description: 'Version control, containerization, and scalable deployment.',
  },
];

export const TECH_ITEMS: TechItem[] = [
  // Frontend
  { id: 'react', name: 'React', category: 'frontend', summary: 'Component-driven UI engineering' },
  { id: 'nextjs', name: 'Next.js', category: 'frontend', summary: 'SSR & production web apps' },
  { id: 'javascript', name: 'JavaScript', category: 'frontend', summary: 'Core interactive web runtime' },
  { id: 'typescript', name: 'TypeScript', category: 'frontend', summary: 'Type-safe application code' },
  { id: 'html5', name: 'HTML5', category: 'frontend', summary: 'Semantic accessible markup' },
  { id: 'css3', name: 'CSS3', category: 'frontend', summary: 'Responsive layout & styling' },

  // Backend
  { id: 'nodejs', name: 'Node.js', category: 'backend', summary: 'Scalable event-driven APIs' },
  { id: 'python', name: 'Python', category: 'backend', summary: 'Automation & AI services' },
  { id: 'express', name: 'Express', category: 'backend', summary: 'Lightweight HTTP services' },

  // Database
  { id: 'postgresql', name: 'PostgreSQL', category: 'database', summary: 'Relational transactional data' },
  { id: 'mongodb', name: 'MongoDB', category: 'database', summary: 'Flexible document storage' },
  { id: 'firebase', name: 'Firebase', category: 'database', summary: 'Real-time cloud backend' },

  // AI & Automation
  { id: 'google-ai', name: 'Google AI', category: 'ai-automation', summary: 'Applied AI tooling' },
  { id: 'gemini', name: 'Gemini', category: 'ai-automation', summary: 'Multimodal intelligence' },
  { id: 'openai', name: 'OpenAI', category: 'ai-automation', summary: 'Language & agent workflows' },
  { id: 'n8n', name: 'n8n', category: 'ai-automation', summary: 'Visual workflow automation' },
  { id: 'ollama', name: 'Ollama', category: 'ai-automation', summary: 'Local model orchestration' },

  // Cloud & Infrastructure
  { id: 'github', name: 'GitHub', category: 'cloud', summary: 'Source control & CI workflows' },
  { id: 'docker', name: 'Docker', category: 'cloud', summary: 'Portable container builds' },
  { id: 'cloud-platforms', name: 'Cloud Platforms', category: 'cloud', summary: 'Modern elastic hosting' },
];
