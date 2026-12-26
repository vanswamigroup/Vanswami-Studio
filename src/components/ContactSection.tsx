import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { INQUIRY_SERVICE_OPTIONS } from '../data/services';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  preselectedService: string;
}

interface FormValues {
  fullName: string;
  email: string;
  companyName: string;
  service: string;
  details: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmitState =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'sent' }
  | { kind: 'error'; message: string }
  | { kind: 'unconfigured'; mailtoUrl: string; whatsappUrl: string; summaryText: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    companyName: '',
    service: preselectedService || INQUIRY_SERVICE_OPTIONS[0],
    details: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ kind: 'idle' });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({
        ...prev,
        service: INQUIRY_SERVICE_OPTIONS.includes(preselectedService)
          ? preselectedService
          : prev.service,
      }));
      setSubmitState((prev) => (prev.kind === 'sent' ? { kind: 'idle' } : prev));
    }
  }, [preselectedService]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (data.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!EMAIL_PATTERN.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.service.trim()) {
      nextErrors.service = 'Please select a service.';
    }
    if (data.details.trim().length < 15) {
      nextErrors.details = 'Please share a brief overview of your project (at least 15 characters).';
    }
    return nextErrors;
  };

  const buildInquiryDraft = (data: FormValues) => {
    const companyLine = data.companyName.trim()
      ? `Company: ${data.companyName.trim()}\n`
      : '';
    const summaryText = [
      `Name: ${data.fullName.trim()}`,
      `Email: ${data.email.trim()}`,
      companyLine.trimEnd(),
      `Service Required: ${data.service}`,
      '',
      'Project Details:',
      data.details.trim(),
    ]
      .filter((line, i, arr) => !(line === '' && i > 0 && arr[i - 1] === ''))
      .join('\n');

    const subject = encodeURIComponent(`Project Inquiry: ${data.service} — ${data.fullName.trim()}`);
    const body = encodeURIComponent(summaryText);
    const mailtoUrl = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      `Hello Vanswami,\n\n${summaryText}`
    )}`;

    return { summaryText, mailtoUrl, whatsappUrl };
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState.kind === 'error' || submitState.kind === 'unconfigured') {
      setSubmitState({ kind: 'idle' });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    if (!SITE_CONFIG.contactFormEndpoint) {
      const draft = buildInquiryDraft(values);
      setSubmitState({
        kind: 'unconfigured',
        mailtoUrl: draft.mailtoUrl,
        whatsappUrl: draft.whatsappUrl,
        summaryText: draft.summaryText,
      });
      return;
    }

    setSubmitState({ kind: 'submitting' });

    try {
      const response = await fetch(SITE_CONFIG.contactFormEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          email: values.email.trim(),
          companyName: values.companyName.trim() || undefined,
          service: values.service,
          details: values.details.trim(),
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setSubmitState({ kind: 'sent' });
      setValues({
        fullName: '',
        email: '',
        companyName: '',
        service: INQUIRY_SERVICE_OPTIONS[0],
        details: '',
      });
    } catch {
      setSubmitState({
        kind: 'error',
        message: `We could not deliver your inquiry right now. Please try again or email us directly at ${SITE_CONFIG.email}.`,
      });
    }
  };

  const copyToClipboard = async (text: string, type: 'email' | 'phone' | 'summary') => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'email') {
        setCopiedEmail(true);
        window.setTimeout(() => setCopiedEmail(false), 2000);
      } else if (type === 'phone') {
        setCopiedPhone(true);
        window.setTimeout(() => setCopiedPhone(false), 2000);
      } else {
        setCopiedSummary(true);
        window.setTimeout(() => setCopiedSummary(false), 2000);
      }
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  const hasWhatsApp = /^\d{8,15}$/.test(SITE_CONFIG.whatsappNumber.trim());

  return (
    <section
      id="contact"
      className="border-t border-slate-200 bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left direct contact column */}
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#4169E1]">Contact</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.2vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#101827]">
              Let&apos;s Start a Conversation.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4E5A6E]">
              Share what you are planning to build, modernize, or automate. We work with startups, growing businesses, and international teams looking for clear technical execution.
            </p>

            <div className="mt-10 space-y-6 border-t border-slate-200 pt-8">
              {/* Direct email */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-[#F7F8FA] text-[#101827]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#4E5A6E]">Email</p>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="mt-0.5 block break-all font-display text-base font-semibold text-[#101827] transition-colors hover:text-[#4169E1]"
                  >
                    {SITE_CONFIG.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(SITE_CONFIG.email, 'email')}
                    className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#4169E1] hover:text-[#101827] cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied to clipboard</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy email address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Direct phone */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-[#F7F8FA] text-[#101827]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#4E5A6E]">Phone</p>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="mt-0.5 inline-block font-display text-base font-semibold tabular-nums text-[#101827] transition-colors hover:text-[#4169E1]"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                  <div>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(SITE_CONFIG.phoneDisplay, 'phone')}
                      className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#4169E1] hover:text-[#101827] cursor-pointer"
                    >
                      {copiedPhone ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copied to clipboard</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy phone number</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* WhatsApp contact */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-[#F7F8FA] text-[#101827]">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#4E5A6E]">WhatsApp</p>
                  {hasWhatsApp ? (
                    <>
                      <a
                        href={`https://wa.me/${SITE_CONFIG.whatsappNumber.trim()}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-block font-display text-base font-semibold tabular-nums text-[#101827] transition-colors hover:text-[#4169E1]"
                      >
                        {SITE_CONFIG.phoneDisplay}
                      </a>
                      <p className="mt-1 text-xs text-[#4E5A6E]">
                        Click to start a direct WhatsApp conversation.
                      </p>
                    </>
                  ) : (
                    <p className="mt-0.5 text-sm leading-relaxed text-[#4E5A6E]">
                      Official business number will be published soon. Please reach us directly by email in the meantime.
                    </p>
                  )}
                </div>
              </div>

              <div className="border-t border-slate-200 pt-6">
                <p className="text-sm font-medium text-[#202938]">
                  {SITE_CONFIG.locationNote}
                </p>
                <p className="mt-1 text-sm text-[#4E5A6E]">
                  Startups · Growing Businesses · Enterprises · International Teams
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right validated inquiry form */}
          <Reveal delayMs={80} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-slate-200 bg-[#F7F8FA] p-6 sm:p-8 lg:p-10"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="block text-sm font-semibold text-[#101827]"
                  >
                    Full Name <span className="text-[#4169E1]">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    value={values.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                    placeholder="Your full name"
                    className={`mt-2 w-full rounded-md border bg-white px-4 py-3 text-sm text-[#101827] placeholder:text-slate-400 transition-colors focus:border-[#4169E1] focus:outline-none focus:ring-2 focus:ring-[#4169E1]/20 ${
                      errors.fullName ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.fullName && (
                    <p id="error-fullName" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-[#101827]"
                  >
                    Email Address <span className="text-[#4169E1]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    placeholder="you@company.com"
                    className={`mt-2 w-full rounded-md border bg-white px-4 py-3 text-sm text-[#101827] placeholder:text-slate-400 transition-colors focus:border-[#4169E1] focus:outline-none focus:ring-2 focus:ring-[#4169E1]/20 ${
                      errors.email ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-companyName"
                    className="block text-sm font-semibold text-[#101827]"
                  >
                    Company Name <span className="font-normal text-[#4E5A6E]">(optional)</span>
                  </label>
                  <input
                    id="contact-companyName"
                    name="companyName"
                    type="text"
                    autoComplete="organization"
                    value={values.companyName}
                    onChange={(e) => handleFieldChange('companyName', e.target.value)}
                    placeholder="Organization or brand name"
                    className="mt-2 w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-sm text-[#101827] placeholder:text-slate-400 transition-colors focus:border-[#4169E1] focus:outline-none focus:ring-2 focus:ring-[#4169E1]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-sm font-semibold text-[#101827]"
                  >
                    Service Required <span className="text-[#4169E1]">*</span>
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    required
                    value={values.service}
                    onChange={(e) => handleFieldChange('service', e.target.value)}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? 'error-service' : undefined}
                    className={`mt-2 w-full rounded-md border bg-white px-4 py-3 text-sm text-[#101827] transition-colors focus:border-[#4169E1] focus:outline-none focus:ring-2 focus:ring-[#4169E1]/20 ${
                      errors.service ? 'border-red-500' : 'border-slate-300'
                    }`}
                  >
                    {INQUIRY_SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p id="error-service" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.service}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="contact-details"
                  className="block text-sm font-semibold text-[#101827]"
                >
                  Project Details <span className="text-[#4169E1]">*</span>
                </label>
                <textarea
                  id="contact-details"
                  name="details"
                  rows={5}
                  required
                  value={values.details}
                  onChange={(e) => handleFieldChange('details', e.target.value)}
                  aria-invalid={Boolean(errors.details)}
                  aria-describedby={errors.details ? 'error-details' : undefined}
                  placeholder="Tell us about your goals, current challenges, or what you'd like to build."
                  className={`mt-2 w-full resize-y rounded-md border bg-white px-4 py-3 text-sm leading-relaxed text-[#101827] placeholder:text-slate-400 transition-colors focus:border-[#4169E1] focus:outline-none focus:ring-2 focus:ring-[#4169E1]/20 ${
                    errors.details ? 'border-red-500' : 'border-slate-300'
                  }`}
                />
                {errors.details && (
                  <p id="error-details" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.details}
                  </p>
                )}
              </div>

              {/* Honest submission status messages */}
              {submitState.kind === 'sent' && (
                <div
                  role="status"
                  className="mt-6 flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Inquiry submitted successfully.</p>
                    <p className="mt-1 text-emerald-800">
                      Thank you for reaching out. We have received your message and will respond to the email address provided.
                    </p>
                  </div>
                </div>
              )}

              {submitState.kind === 'error' && (
                <div
                  role="alert"
                  className="mt-6 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
                  <p>{submitState.message}</p>
                </div>
              )}

              {submitState.kind === 'unconfigured' && (
                <div
                  role="status"
                  className="mt-6 rounded-lg border border-[#4169E1]/30 bg-white p-5 text-sm text-[#202938]"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#4169E1]" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-[#101827]">
                        Inquiry prepared — direct submission is not connected yet
                      </p>
                      <p className="mt-1.5 leading-relaxed text-[#4E5A6E]">
                        This website is not yet connected to a live form backend, so your message has not been sent automatically. Send your formatted inquiry straight to{' '}
                        <span className="font-medium text-[#101827]">{SITE_CONFIG.email}</span>{' '}
                        using one of the options below.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <a
                          href={submitState.mailtoUrl}
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#101827] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E2A40]"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          <span>Open in Email Client</span>
                        </a>
                        {hasWhatsApp && (
                          <a
                            href={submitState.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#4169E1]/40 bg-[#4169E1]/10 px-4 py-2 text-xs font-semibold text-[#101827] transition-colors hover:bg-[#4169E1]/15"
                          >
                            <MessageSquare className="h-4 w-4 text-[#4169E1]" aria-hidden="true" />
                            <span>Send via WhatsApp</span>
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => copyToClipboard(submitState.summaryText, 'summary')}
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#101827] transition-colors hover:bg-slate-50 cursor-pointer"
                        >
                          {copiedSummary ? (
                            <>
                              <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                              <span>Copied Inquiry</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" aria-hidden="true" />
                              <span>Copy Formatted Inquiry</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitState.kind === 'submitting'}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#4169E1] px-7 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#3358CC] disabled:opacity-60 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4169E1]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {submitState.kind === 'submitting' ? 'Sending...' : 'Send Inquiry'}
                  </span>
                </button>

                <p className="text-xs text-[#4E5A6E]">
                  Required fields are marked with <span className="text-[#4169E1]">*</span>
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
