export type ProjectKind = 'Concept' | 'Project';

export interface PortfolioProject {
  id: string;
  title: string;
  kind: ProjectKind;
  industry: string;
  servicesProvided: string[];
  /** Matches an option in INQUIRY_SERVICE_OPTIONS for the contact form. */
  inquiryService: string;
  description: string;
  architectureHighlights: string[];
  imageUrl: string;
  imageAlt: string;
  /**
   * Populate only when a verified live URL is available.
   * When omitted, the card opens a detailed preview drawer instead of a dead link.
   */
  liveUrl?: string;
}

/**
 * Central portfolio data structure.
 * Add completed client projects or published products here as they launch.
 * Current entries are transparently labeled as internal concept architectures
 * to illustrate capability without fabricating client claims or metrics.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'unified-operations-workspace',
    title: 'Unified Business Operations Workspace',
    kind: 'Concept',
    industry: 'Operations & B2B Services',
    servicesProvided: ['Custom Software', 'Admin Dashboards', 'API Integrations'],
    inquiryService: 'Software Development',
    description:
      'A modular operations workspace concept unifying customer records, internal workflows, inventory tracking, and executive reporting inside a single responsive interface.',
    architectureHighlights: [
      'Role-aware workspace structure for operations, sales, and management teams',
      'Modular service layer ready to integrate billing, messaging, and inventory APIs',
      'Clean responsive layout engineered for desktop monitoring and tablet use',
    ],
    imageUrl: '/src/assets/images/concept_operations_platform_1798294649454.jpg',
    imageAlt:
      'Minimalist studio view of a desktop monitor displaying a clean navy and off-white operations workspace wireframe concept',
  },
  {
    id: 'ai-lead-workflow-engine',
    title: 'Intelligent Lead & Support Workflow Blueprint',
    kind: 'Concept',
    industry: 'Automation & Customer Operations',
    servicesProvided: ['AI Agents', 'Workflow Automation', 'WhatsApp Automation'],
    inquiryService: 'AI Automation & Intelligent Systems',
    description:
      'A structured automation blueprint connecting inbound website inquiries, automated qualification, CRM routing, and human-handoff support workflows across messaging channels.',
    architectureHighlights: [
      'Multi-channel intake uniting web forms, email, and WhatsApp business messaging',
      'Rule-based and AI-assisted inquiry triage with clear human escalation paths',
      'Auditable workflow logs designed for maintainable business process automation',
    ],
    imageUrl: '/src/assets/images/concept_ai_workflow_1798294651465.jpg',
    imageAlt:
      'Architectural studio arrangement of connected ceramic and slate geometric nodes illustrating intelligent workflow pathways',
  },
  {
    id: 'mobile-booking-companion',
    title: 'Cross-Platform Booking & Commerce Experience',
    kind: 'Concept',
    industry: 'Retail & Service Booking',
    servicesProvided: ['Mobile App Development', 'UI Architecture', 'Backend Integration'],
    inquiryService: 'Mobile App Development',
    description:
      'A streamlined mobile application concept tailored for service discovery, instant scheduling, customer notifications, and direct order management on Android and iOS.',
    architectureHighlights: [
      'Touch-first navigation designed for fast booking completion and clarity',
      'Unified API architecture sharing catalog and booking state with web storefronts',
      'Prepared for push notifications, payment gateways, and customer profiles',
    ],
    imageUrl: '/src/assets/images/concept_mobile_commerce_1798294650844.jpg',
    imageAlt:
      'Matte charcoal smartphone resting on pale slate concrete displaying a minimal mobile booking interface concept',
  },
];
