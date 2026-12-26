import { useEffect } from 'react';
import { X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface LegalModalProps {
  activeDoc: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ activeDoc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!activeDoc) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;

  const isPrivacy = activeDoc === 'privacy';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101827]/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-medium text-[#4169E1]">
              {SITE_CONFIG.companyName} Legal
            </p>
            <h2
              id="legal-modal-title"
              className="mt-1 font-display text-2xl font-bold text-[#101827]"
            >
              {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal notice"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-slate-200 text-[#101827] transition-colors hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#334155]">
          {isPrivacy ? (
            <>
              <p>
                This website is operated by {SITE_CONFIG.companyName}. We respect your privacy and collect only the information you choose to share directly when submitting a project inquiry or contacting us via email.
              </p>
              <div>
                <h3 className="font-display text-base font-semibold text-[#101827]">
                  Information You Provide
                </h3>
                <p className="mt-1.5">
                  When you reach out through our inquiry form or email ({SITE_CONFIG.email}), you may provide your name, email address, company name, selected service, and project details. We use this information solely to respond to your inquiry and discuss potential collaboration.
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-[#101827]">
                  Data Handling &amp; Third Parties
                </h3>
                <p className="mt-1.5">
                  We do not sell personal information. If a third-party form delivery or analytics service is configured on this domain in the future, this notice should be updated to reflect the specific providers used.
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-[#101827]">
                  Contact for Privacy Requests
                </h3>
                <p className="mt-1.5">
                  For any questions regarding this Privacy Policy, please contact{' '}
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="font-medium text-[#4169E1] hover:underline"
                  >
                    {SITE_CONFIG.email}
                  </a>
                  .
                </p>
              </div>
            </>
          ) : (
            <>
              <p>
                By accessing the {SITE_CONFIG.companyName} website, you agree to use its content for lawful informational and business inquiry purposes only.
              </p>
              <div>
                <h3 className="font-display text-base font-semibold text-[#101827]">
                  Intellectual Property
                </h3>
                <p className="mt-1.5">
                  All branding, original copy, interface designs, and visual concepts displayed on this site belong to {SITE_CONFIG.companyName} unless otherwise noted. Third-party technology names and marks belong to their respective owners and do not imply endorsement or official partnership.
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-[#101827]">
                  Concept Showcases &amp; Project Scopes
                </h3>
                <p className="mt-1.5">
                  Any portfolio entries labeled as concepts are illustrative architectural previews. Actual project deliverables, timelines, pricing, and support obligations are governed exclusively by written agreements executed with clients.
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-[#101827]">
                  Contact
                </h3>
                <p className="mt-1.5">
                  Questions regarding these terms may be sent to{' '}
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="font-medium text-[#4169E1] hover:underline"
                  >
                    {SITE_CONFIG.email}
                  </a>
                  .
                </p>
              </div>
            </>
          )}
        </div>

        <div className="mt-8 flex justify-end border-t border-slate-200 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#101827] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1E2A40] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
