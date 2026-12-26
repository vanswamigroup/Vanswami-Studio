import { Reveal } from './Reveal';

const STEPS = [
  {
    number: '01',
    title: 'Discover',
    description:
      'Understand the business, its challenges, goals and requirements.',
  },
  {
    number: '02',
    title: 'Strategize',
    description:
      'Develop a clear roadmap, technical direction and project strategy.',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'Design, develop, integrate and thoroughly test the solution.',
  },
  {
    number: '04',
    title: 'Evolve',
    description:
      'Launch, improve and support the solution as the business grows.',
  },
];

export function ApproachSection() {
  return (
    <section
      id="approach"
      className="relative overflow-hidden bg-[#101827] py-20 text-white lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-45"
      />

      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-10">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-[#55C6E8]">Our Approach</p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.2vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.02em] text-white">
            From Ideas to Intelligent Solutions.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            A structured delivery path that keeps business outcomes, technical clarity, and long-term adaptability aligned from the first conversation onward.
          </p>
        </Reveal>

        {/* Horizontal connected 4-step process */}
        <div className="relative mt-16">
          {/* Connecting hairline rail across desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-[21px] hidden h-px bg-gradient-to-r from-[#4169E1] via-[#55C6E8]/70 to-white/20 lg:block"
          />

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {STEPS.map((step, idx) => (
              <Reveal key={step.number} delayMs={idx * 90}>
                <div className="relative flex flex-col">
                  <div className="flex items-center gap-3">
                    <span className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#55C6E8]/40 bg-[#171C27] font-display text-sm font-bold tabular-nums text-[#55C6E8]">
                      {step.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-white/15 lg:hidden"
                    />
                  </div>

                  <h3 className="mt-6 font-display text-xl font-semibold tracking-[-0.015em] text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
