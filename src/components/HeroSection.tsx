import { useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';

interface HeroSectionProps {
  onStartProject: () => void;
  onExploreServices: () => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/hero_tech_architecture_1798294650845.jpg';

export function HeroSection({ onStartProject, onExploreServices }: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#101827] text-white"
    >
      {/* Restrained architectural grid line background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-70"
      />
      {/* Subtle tonal depth shift */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(65,105,225,0.16),transparent_55%)]"
      />

      <div className="relative mx-auto max-w-[1280px] px-6 py-16 lg:px-10 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium tracking-wide text-[#55C6E8]">
              Your Technology &amp; Digital Transformation Partner.
            </p>

            <h1 className="mt-5 font-display text-[clamp(2.35rem,4.4vw,3.85rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white">
              Technology That Moves Businesses Forward.
            </h1>

            <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-slate-300 lg:text-[17px]">
              We build intelligent digital experiences, custom software and AI-powered solutions that help businesses simplify operations, unlock opportunities and scale without boundaries.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#4169E1] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#3358CC] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55C6E8]"
              >
                <span>Start Your Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-white/20 px-6 py-3 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-white/40 hover:bg-white/5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55C6E8]"
              >
                Explore Our Services
              </button>
            </div>
          </div>

          {/* Right abstract architectural technology visual */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#171C27] shadow-2xl shadow-black/40">
              {!imageFailed ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Abstract interlocking dark slate monoliths and smoked glass planes with subtle blue and cyan edge reflections representing connected enterprise technology"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="aspect-[16/10] w-full object-cover object-center"
                />
              ) : (
                <div className="flex aspect-[16/10] w-full flex-col items-center justify-center bg-gradient-to-br from-[#171C27] via-[#101827] to-[#1A2942] p-8 text-center">
                  <Layers className="h-10 w-10 text-[#55C6E8]" aria-hidden="true" />
                  <p className="mt-4 font-display text-lg font-semibold text-white">
                    Connected Digital Systems
                  </p>
                  <p className="mt-1 text-sm text-slate-300">
                    Custom software, intelligent automation, and scalable web architecture.
                  </p>
                </div>
              )}

              {/* Subtle bottom scrim framing the core brand discipline line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#101827]/90 via-[#101827]/35 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 px-5 py-4 text-xs text-slate-200">
                <span className="font-medium tracking-wide">
                  Software · AI Systems · Web &amp; Mobile
                </span>
                <span className="text-slate-300 hidden sm:inline">
                  Beyond Innovation. Beyond Boundaries.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Clean full-width bottom anchor bar with core focus disciplines */}
        <div className="mt-14 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-3 lg:mt-18">
          <div>
            <p className="font-display text-sm font-semibold text-white">Custom Software</p>
            <p className="mt-1 text-sm text-slate-300">
              Tailored business platforms, CRMs, ERPs, and operational dashboards.
            </p>
          </div>
          <div>
            <p className="font-display text-sm font-semibold text-white">AI &amp; Automation</p>
            <p className="mt-1 text-sm text-slate-300">
              Intelligent agents, messaging flows, and connected process automation.
            </p>
          </div>
          <div>
            <p className="font-display text-sm font-semibold text-white">Web &amp; Mobile Experiences</p>
            <p className="mt-1 text-sm text-slate-300">
              High-performance digital products engineered for India and global markets.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
