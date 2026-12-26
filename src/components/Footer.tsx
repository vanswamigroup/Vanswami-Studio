import { Mail, MessageSquare, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { SERVICE_OFFERINGS } from '../data/services';

interface FooterProps {
  onOpenLegal: (doc: 'privacy' | 'terms') => void;
  onSelectService: (inquiryValue: string) => void;
}

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Approach', href: '#approach' },
  { label: 'Technology', href: '#technology' },
  { label: 'Our Work', href: '#work' },
  { label: 'Vision', href: '#vision' },
  { label: 'Contact', href: '#contact' },
];

export function Footer({ onOpenLegal, onSelectService }: FooterProps) {
  const scrollToSection = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const configuredSocials = SITE_CONFIG.socialLinks.filter((link) => link.url.trim() !== '');

  return (
    <footer className="border-t border-white/10 bg-[#101827] text-slate-300">
      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              aria-label={`${SITE_CONFIG.companyName} — Home`}
              className="inline-flex items-center"
            >
              <img
                src={SITE_CONFIG.logos.horizontal}
                alt="Vanswami logo"
                width={2961}
                height={1000}
                className="h-11 w-auto object-contain mix-blend-lighten select-none"
              />
            </a>
            <p className="mt-2.5 text-sm font-medium text-[#55C6E8]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-slate-400">
              A technology and digital solutions company building custom software, AI automation systems, and digital platforms for modern businesses.
            </p>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_OFFERINGS.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.inquiryValue)}
                    className="text-left text-slate-400 transition-colors hover:text-white cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Connect</h3>
            <div className="mt-4 space-y-3">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-white break-all"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#55C6E8]" aria-hidden="true" />
                <span>{SITE_CONFIG.email}</span>
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#55C6E8]" aria-hidden="true" />
                <span className="tabular-nums">{SITE_CONFIG.phoneDisplay}</span>
              </a>
              {SITE_CONFIG.whatsappNumber && (
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-white"
                >
                  <MessageSquare className="h-4 w-4 shrink-0 text-[#55C6E8]" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              )}
            </div>

            <div className="mt-6">
              <p className="text-xs font-medium text-slate-400">Social Channels</p>
              {configuredSocials.length > 0 ? (
                <div className="mt-3 flex flex-wrap gap-4 text-sm">
                  {configuredSocials.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-300 transition-colors hover:text-[#55C6E8]"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  LinkedIn · X · GitHub · Instagram (official links configurable in site settings)
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.companyName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
