import { useState } from 'react';
import {
  ArrowUpRight,
  Cpu,
  Globe,
  Layers,
  Smartphone,
  TrendingUp,
} from 'lucide-react';
import { SERVICE_OFFERINGS, type ServiceId } from '../data/services';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onSelectServiceInquiry: (inquiryValue: string) => void;
}

const SERVICE_ICONS: Record<ServiceId, typeof Layers> = {
  'software-development': Layers,
  'ai-automation': Cpu,
  'web-development': Globe,
  'mobile-app-development': Smartphone,
  'digital-growth': TrendingUp,
};

export function ServicesSection({ onSelectServiceInquiry }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | ServiceId>('all');

  const visibleServices =
    activeFilter === 'all'
      ? SERVICE_OFFERINGS
      : SERVICE_OFFERINGS.filter((service) => service.id === activeFilter);

  return (
    <section
      id="services"
      className="border-y border-slate-200/80 bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold text-[#4169E1]">Our Services</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.2vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#101827]">
              Technology Solutions. Built Around Your Business.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4E5A6E] lg:text-[17px]">
              From your first digital presence to advanced business systems, we help transform ideas into practical technology solutions.
            </p>
          </Reveal>

          {/* Interactive filter segmented control */}
          <div
            role="tablist"
            aria-label="Filter service offerings"
            className="flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F7F8FA] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              onClick={() => setActiveFilter('all')}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeFilter === 'all'
                  ? 'bg-[#101827] text-white'
                  : 'text-[#4E5A6E] hover:text-[#101827]'
              }`}
            >
              All Solutions
            </button>
            {SERVICE_OFFERINGS.map((service) => (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === service.id}
                onClick={() => setActiveFilter(service.id)}
                className={`rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeFilter === service.id
                    ? 'bg-[#101827] text-white'
                    : 'text-[#4E5A6E] hover:text-[#101827]'
                }`}
              >
                {service.shortTitle}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric bento / editorial service layout */}
        <div
          className={`mt-14 grid gap-6 ${
            activeFilter === 'all' ? 'lg:grid-cols-12' : 'grid-cols-1'
          }`}
        >
          {visibleServices.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.id];
            const isExpandedLead = activeFilter === 'all' && (idx === 0 || idx === 1);
            const colSpanClass =
              activeFilter !== 'all'
                ? 'col-span-1'
                : isExpandedLead
                  ? 'lg:col-span-6'
                  : 'lg:col-span-4';

            const isDarkSurface = service.id === 'ai-automation';

            return (
              <Reveal
                key={service.id}
                delayMs={Math.min(idx * 60, 240)}
                className={colSpanClass}
              >
                <article
                  className={`group flex h-full flex-col justify-between rounded-xl border p-7 transition-colors duration-200 lg:p-8 ${
                    isDarkSurface
                      ? 'border-[#1E2A40] bg-[#101827] text-white hover:border-[#4169E1]/60'
                      : 'border-slate-200 bg-[#F7F8FA] text-[#101827] hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className={`font-display text-sm font-semibold tabular-nums ${
                          isDarkSurface ? 'text-[#55C6E8]' : 'text-[#4169E1]'
                        }`}
                      >
                        {service.index}
                      </span>
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg border ${
                          isDarkSurface
                            ? 'border-white/10 bg-white/5 text-[#55C6E8]'
                            : 'border-slate-200 bg-white text-[#101827]'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>

                    <h3
                      className={`mt-6 font-display text-2xl font-bold tracking-[-0.02em] ${
                        isDarkSurface ? 'text-white' : 'text-[#101827]'
                      }`}
                    >
                      {service.title}
                    </h3>

                    <p
                      className={`mt-3 text-[15px] leading-relaxed ${
                        isDarkSurface ? 'text-slate-300' : 'text-[#4E5A6E]'
                      }`}
                    >
                      {service.description}
                    </p>

                    {/* Clean unboxed typographic capability list */}
                    <ul
                      className={`mt-7 grid gap-x-6 gap-y-2.5 border-t pt-6 text-sm ${
                        isExpandedLead || activeFilter !== 'all'
                          ? 'sm:grid-cols-2'
                          : 'grid-cols-1'
                      } ${
                        isDarkSurface
                          ? 'border-white/10 text-slate-200'
                          : 'border-slate-200/90 text-[#202938]'
                      }`}
                    >
                      {service.services.map((capability) => (
                        <li
                          key={capability}
                          className="flex items-center justify-between gap-2"
                        >
                          <span>{capability}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectServiceInquiry(service.inquiryValue)}
                      className={`inline-flex min-h-[42px] items-center gap-2 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 ${
                        isDarkSurface
                          ? 'text-[#55C6E8] hover:text-white focus-visible:outline-[#55C6E8]'
                          : 'text-[#4169E1] hover:text-[#101827] focus-visible:outline-[#4169E1]'
                      }`}
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
