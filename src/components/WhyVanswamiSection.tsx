import { Reveal } from './Reveal';

const REASONS = [
  {
    index: '01',
    title: 'Business-First Thinking',
    description:
      'We begin with your workflows, customers, and commercial priorities before recommending a single framework or tool.',
  },
  {
    index: '02',
    title: 'Practical Innovation',
    description:
      'We apply AI and modern automation where they save real effort and improve clarity—never as unnecessary complexity.',
  },
  {
    index: '03',
    title: 'Scalable Technology',
    description:
      'Systems are structured cleanly with modular components and APIs so new capabilities can be added without rebuilding from scratch.',
  },
  {
    index: '04',
    title: 'Quality-Focused Development',
    description:
      'Careful interface craft, responsive layouts, accessible markup, and thorough verification guide every release.',
  },
  {
    index: '05',
    title: 'Reliable Communication',
    description:
      'Clear milestones, direct updates, and honest trade-offs keep projects aligned across time zones in India and abroad.',
  },
  {
    index: '06',
    title: 'Long-Term Technology Vision',
    description:
      'We design every website, app, and workflow with the broader goal of connected, intelligent business operations in mind.',
  },
];

export function WhyVanswamiSection() {
  return (
    <section className="bg-[#F7F8FA] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-[#4169E1]">Why Vanswami</p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.2vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#101827]">
            Why Businesses Choose Vanswami.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4E5A6E]">
            A disciplined engineering mindset focused on clarity, dependability, and practical digital progress.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason, idx) => (
            <Reveal key={reason.index} delayMs={Math.min(idx * 55, 250)}>
              <div className="border-t border-slate-300/80 pt-6">
                <span className="font-display text-xs font-semibold tabular-nums tracking-wider text-[#4169E1]">
                  {reason.index}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.015em] text-[#101827]">
                  {reason.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#4E5A6E]">
                  {reason.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
