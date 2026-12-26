import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';

interface FinalCtaSectionProps {
  onStartProject: () => void;
  onContactUs: () => void;
}

export function FinalCtaSection({ onStartProject, onContactUs }: FinalCtaSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#171C27] py-20 text-white lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(65,105,225,0.18),transparent_65%)]"
      />

      <div className="relative mx-auto max-w-[900px] px-6 text-center lg:px-10">
        <Reveal>
          <p className="text-sm font-semibold text-[#55C6E8]">
            Beyond Innovation. Beyond Boundaries.
          </p>
          <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,3.15rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white">
            Have an Idea? Let&apos;s Build What&apos;s Next.
          </h2>
          <p className="mx-auto mt-5 max-w-[58ch] text-base leading-relaxed text-slate-300 lg:text-[17px]">
            Whether you&apos;re starting something new, improving your digital presence or looking to automate your business, let&apos;s explore what we can build together.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#4169E1] px-7 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#3358CC] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55C6E8]"
            >
              <span>Start a Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onContactUs}
              className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-white/25 px-7 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:border-white/45 hover:bg-white/5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55C6E8]"
            >
              Contact Us
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
