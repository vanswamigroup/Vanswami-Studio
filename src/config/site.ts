export interface SocialLink {
  id: 'linkedin' | 'x' | 'github' | 'instagram';
  label: string;
  /** Leave empty until the official profile URL is configured. */
  url: string;
}

export const SITE_CONFIG = {
  companyName: 'Vanswami',
  tagline: 'Beyond Innovation. Beyond Boundaries.',
  email: 'vanswami.group@gmail.com',
  phoneDisplay: '+91 9303997810',
  phoneHref: 'tel:+919303997810',
  /** Official WhatsApp Business number in E.164 digits only (no + or spaces). */
  whatsappNumber: '919303997810',
  /** Official brand logo assets */
  logos: {
    square: '/assets/aistudio/vanswami-logo__1__a2794177.png',
    horizontal: '/assets/aistudio/vanswami-logo-horizontal__1__da44ef81.png',
  },
  /**
   * Optional live form endpoint (e.g., Formspree, Web3Forms, or your backend API URL).
   * Can also be set via the VITE_CONTACT_FORM_ENDPOINT environment variable in Netlify.
   * When empty, the contact form validates input honestly and offers direct
   * mailto / WhatsApp / copy actions without displaying a fake submission confirmation.
   */
  contactFormEndpoint: (import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined)?.trim() || '',
  locationNote: 'Serving businesses in India and worldwide',
  copyrightYear: 2026,
  founder: {
    name: 'Vivek Goswami',
    role: 'Founder, Vanswami',
  },
  socialLinks: [
    { id: 'linkedin', label: 'LinkedIn', url: '' },
    { id: 'x', label: 'X', url: '' },
    { id: 'github', label: 'GitHub', url: '' },
    { id: 'instagram', label: 'Instagram', url: '' },
  ] as SocialLink[],
};
