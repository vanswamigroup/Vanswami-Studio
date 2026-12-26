import { SITE_CONFIG } from '../config/site';
import { Reveal } from './Reveal';

export function FounderSection() {
  return (
    <section className="bg-[#F7F8FA] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <Reveal>
          <div className="grid items-center gap-10 rounded-xl border border-slate-200 bg-white p-8 sm:p-12 lg:grid-cols-12 lg:gap-14">
            {/* Minimal architectural monogram mark */}
            <div className="lg:col-span-4">
              <div className="relative flex aspect-[4/3] max-w-[300px] flex-col justify-between overflow-hidden rounded-lg bg-[#101827] p-7 text-white lg:aspect-square lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-55"
                />
                <span className="relative text-xs font-medium tracking-[0.14em] text-[#55C6E8]">
                  {SITE_CONFIG.companyName.toUpperCase()}
                </span>

                <div className="relative">
                  <p className="font-display text-5xl font-bold tracking-[-0.04em] text-white sm:text-6xl">
                    VG
                  </p>
                  <div className="mt-4 h-px w-12 bg-[#4169E1]" aria-hidden="true" />
                  <p className="mt-3 font-display text-base font-semibold text-white">
                    {SITE_CONFIG.founder.name}
                  </p>
                  <p className="text-sm text-slate-300">
                    {SITE_CONFIG.founder.role}
                  </p>
                </div>
              </div>
            </div>

            {/* Founder narrative */}
            <div className="lg:col-span-8">
              <p className="text-sm font-semibold text-[#4169E1]">About the Founder</p>
              <h2 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-[1.18] tracking-[-0.02em] text-[#101827]">
                Driven by Vision. Built Through Innovation.
              </h2>

              <div className="mt-6 space-y-4 max-w-[60ch] text-base leading-[1.7] text-[#334155]">
                <p>
                  Vanswami is driven by a vision to make advanced technology more accessible, practical and impactful for businesses.
                </p>
                <p>
                  With a focus on innovation, continuous learning and building meaningful digital solutions, the journey is centred around creating technology that delivers real value.
                </p>
              </div>

              <div className="mt-8 border-t border-slate-200 pt-6">
                <p className="font-display text-base font-bold text-[#101827]">
                  {SITE_CONFIG.founder.name}
                </p>
                <p className="mt-0.5 text-sm text-[#4E5A6E]">
                  {SITE_CONFIG.founder.role}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
