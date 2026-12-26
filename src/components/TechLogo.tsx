import { Cloud, GitBranch, Workflow } from 'lucide-react';

interface TechLogoProps {
  id: string;
  className?: string;
}

/**
 * Clean monochrome vector emblems representing modern technologies.
 * Rendered without implying official vendor partnerships or certifications.
 */
export function TechLogo({ id, className = 'h-6 w-6' }: TechLogoProps) {
  switch (id) {
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M8.5 16V8l8.2 10.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 8v4.5" strokeLinecap="round" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M11 9v6.2a1.8 1.8 0 0 1-1.8 1.8H8" strokeLinecap="round" />
          <path d="M16.8 10.4c-.4-.7-1-1-1.8-1-1 0-1.7.6-1.7 1.4 0 1 .9 1.3 2 1.6 1.1.3 2 .7 2 1.8 0 1-.9 1.8-2.2 1.8-1 0-1.8-.4-2.3-1.1" strokeLinecap="round" />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M6.8 10h5.4M9.5 10v6.8" strokeLinecap="round" />
          <path d="M17.2 10.8c-.4-.6-1-.9-1.7-.9-.9 0-1.6.5-1.6 1.3 0 .9.8 1.2 1.8 1.5 1.1.3 1.9.7 1.9 1.7 0 1-.8 1.7-2 1.7-.9 0-1.6-.4-2.1-1" strokeLinecap="round" />
        </svg>
      );
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
          <path d="M4.5 3.5h15l-1.4 14.3L12 20.5l-6.1-2.7L4.5 3.5Z" strokeLinejoin="round" />
          <path d="M8.4 7.8h7.2l-.2 2.4H9l.2 2.3h5.9l-.4 3.4-2.7.9-2.7-.9-.2-1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
          <path d="M4.5 3.5h15l-1.4 14.3L12 20.5l-6.1-2.7L4.5 3.5Z" strokeLinejoin="round" />
          <path d="M8.2 7.8h7.6l-.5 2.5H9.1l6.1.2-.5 3.4-2.7 1-2.7-1-.2-1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
          <path d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4L12 2.8Z" strokeLinejoin="round" />
          <path d="M9 14.8V9.2l6 5.6V9.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
          <path d="M12 3.5c-3 0-2.8 1.3-2.8 2.8v2.2h5.6v.8H7.2C5.2 9.3 3.5 10.7 3.5 12.8s1.5 3.1 3.3 3.1h1.7v-2c0-1.6 1.3-2.9 2.9-2.9h4.1c1.3 0 2.3-1 2.3-2.3V6.3c0-1.7-1.4-2.8-3.8-2.8H12Z" strokeLinejoin="round" />
          <path d="M12 20.5c3 0 2.8-1.3 2.8-2.8v-2.2H9.2v-.8h7.6c2 0 3.7-1.4 3.7-3.5s-1.5-3.1-3.3-3.1h-1.7v2c0 1.6-1.3 2.9-2.9 2.9H8.5c-1.3 0-2.3 1-2.3 2.3v2.4c0 1.7 1.4 2.8 3.8 2.8H12Z" strokeLinejoin="round" />
          <circle cx="9.6" cy="6.1" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="14.4" cy="17.9" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'express':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
          <path d="M3.5 12h8M3.5 8h6.5M3.5 16h6.5" strokeLinecap="round" />
          <path d="m14 8.5 6.5 7M20.5 8.5l-6.5 7" strokeLinecap="round" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.2" rx="7.2" ry="3" />
          <path d="M4.8 6.2v5.4c0 1.6 3.2 3 7.2 3s7.2-1.4 7.2-3V6.2" />
          <path d="M4.8 11.6v5.4c0 1.6 3.2 3 7.2 3s7.2-1.4 7.2-3v-5.4" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
          <path d="M12 2.8c3.6 3.3 5.2 6.8 5.2 10 0 3.5-2.1 6-5.2 8.1-3.1-2.1-5.2-4.6-5.2-8.1 0-3.2 1.6-6.7 5.2-10Z" strokeLinejoin="round" />
          <path d="M12 20.9v-9.6" strokeLinecap="round" />
        </svg>
      );
    case 'firebase':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
          <path d="M6.2 17.5 8.5 4.2l4.3 7.4" strokeLinejoin="round" />
          <path d="m6.2 17.5 11.6-10-1.4 10L12 20.2l-5.8-2.7Z" strokeLinejoin="round" />
        </svg>
      );
    case 'google-ai':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
          <path d="M12 3.2C12 8.3 15.7 12 20.8 12 15.7 12 12 15.7 12 20.8 12 15.7 8.3 12 3.2 12 8.3 12 12 8.3 12 3.2Z" strokeLinejoin="round" />
        </svg>
      );
    case 'gemini':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
          <path d="M12 2.5c.8 5.2 4.3 8.7 9.5 9.5-5.2.8-8.7 4.3-9.5 9.5-.8-5.2-4.3-8.7-9.5-9.5 5.2-.8 8.7-4.3 9.5-9.5Z" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'openai':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="3.4" />
          <path d="M12 3.5a4.5 4.5 0 0 1 4.2 6M19.4 7.7a4.5 4.5 0 0 1-3.1 6.6M19.4 16.3a4.5 4.5 0 0 1-7.4 0M12 20.5a4.5 4.5 0 0 1-4.2-6M4.6 16.3a4.5 4.5 0 0 1 3.1-6.6M4.6 7.7a4.5 4.5 0 0 1 7.4 0" strokeLinecap="round" />
        </svg>
      );
    case 'n8n':
      return <Workflow className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'ollama':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
          <path d="M8.5 8.5V5.2a1.7 1.7 0 0 1 3.4 0v2.1h.2V5.2a1.7 1.7 0 0 1 3.4 0v3.3" strokeLinecap="round" />
          <rect x="6.5" y="8.5" width="11" height="11" rx="4.5" />
          <circle cx="10.2" cy="13.2" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="13.8" cy="13.2" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'github':
      return <GitBranch className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'docker':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
          <rect x="4" y="10" width="3.2" height="3" />
          <rect x="7.8" y="10" width="3.2" height="3" />
          <rect x="11.6" y="10" width="3.2" height="3" />
          <rect x="7.8" y="6.4" width="3.2" height="3" />
          <rect x="11.6" y="6.4" width="3.2" height="3" />
          <path d="M3 13.8h14.5c1.5 0 2.7-.5 3.3-1.4-.3 4.2-3.7 6.8-8.9 6.8-5.1 0-8.4-2.1-8.9-5.4Z" strokeLinejoin="round" />
        </svg>
      );
    case 'cloud-platforms':
    default:
      return <Cloud className={className} strokeWidth={1.6} aria-hidden="true" />;
  }
}
