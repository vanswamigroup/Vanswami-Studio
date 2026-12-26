export type ServiceId =
  | 'software-development'
  | 'ai-automation'
  | 'web-development'
  | 'mobile-app-development'
  | 'digital-growth';

export interface ServiceOffering {
  id: ServiceId;
  index: string;
  title: string;
  shortTitle: string;
  description: string;
  services: string[];
  ctaLabel: string;
  inquiryValue: string;
  accentTone: 'blue' | 'cyan' | 'slate';
}

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: 'software-development',
    index: '01',
    title: 'Software Development',
    shortTitle: 'Software',
    description:
      'Custom-built software designed around your business processes, operational needs and long-term goals.',
    services: [
      'Custom Software',
      'CRM Development',
      'ERP Solutions',
      'Business Management Systems',
      'Admin Dashboards',
      'Inventory Management',
      'SaaS Applications',
      'API Integrations',
    ],
    ctaLabel: 'Explore Software Solutions',
    inquiryValue: 'Software Development',
    accentTone: 'blue',
  },
  {
    id: 'ai-automation',
    index: '02',
    title: 'AI Automation & Intelligent Systems',
    shortTitle: 'AI & Automation',
    description:
      'Make business operations smarter with AI-powered automation, intelligent workflows and connected systems.',
    services: [
      'AI Agents',
      'AI Chatbots',
      'Workflow Automation',
      'WhatsApp Automation',
      'Lead Management Automation',
      'Customer Support Automation',
      'Business Process Automation',
      'AI Integrations',
    ],
    ctaLabel: 'Explore AI Solutions',
    inquiryValue: 'AI Automation & Intelligent Systems',
    accentTone: 'cyan',
  },
  {
    id: 'web-development',
    index: '03',
    title: 'Web Development',
    shortTitle: 'Web',
    description:
      'Create a powerful online presence with high-performance websites designed to engage visitors and generate business opportunities.',
    services: [
      'Business Websites',
      'Corporate Websites',
      'Landing Pages',
      'E-commerce Websites',
      'Web Applications',
      'Portfolio Websites',
      'Custom Web Solutions',
    ],
    ctaLabel: 'Build Your Website',
    inquiryValue: 'Web Development',
    accentTone: 'slate',
  },
  {
    id: 'mobile-app-development',
    index: '04',
    title: 'Mobile App Development',
    shortTitle: 'Mobile Apps',
    description:
      'Build intuitive mobile experiences that connect businesses with their customers.',
    services: [
      'Android Applications',
      'iOS Applications',
      'Business Applications',
      'E-commerce Apps',
      'Booking Applications',
      'Custom Mobile Applications',
    ],
    ctaLabel: 'Build Your App',
    inquiryValue: 'Mobile App Development',
    accentTone: 'blue',
  },
  {
    id: 'digital-growth',
    index: '05',
    title: 'Digital Growth & Marketing',
    shortTitle: 'Digital Growth',
    description:
      'Strengthen your digital presence, reach the right audience and build sustainable online growth.',
    services: [
      'Search Engine Optimization',
      'Google Business Profile',
      'Social Media Marketing',
      'Performance Marketing',
      'Google Ads',
      'Content Marketing',
      'Lead Generation',
    ],
    ctaLabel: 'Grow Your Business',
    inquiryValue: 'Digital Growth & Marketing',
    accentTone: 'cyan',
  },
];

export const INQUIRY_SERVICE_OPTIONS: string[] = [
  ...SERVICE_OFFERINGS.map((service) => service.inquiryValue),
  'General Technology Consultation',
];
