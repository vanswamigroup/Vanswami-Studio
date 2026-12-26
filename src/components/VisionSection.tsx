import { useState } from 'react';
import { Network } from 'lucide-react';
import { Reveal } from './Reveal';

const VISION_IMAGE_PATH = '/src/assets/images/vision_ecosystem_1798294649663.jpg';

const ECOSYSTEM_PILLARS = [
  {
    title: 'Custom Software Layer',
    description: 'Core operational applications shaped around your exact workflows and teams.',
  },
  {
    title: 'Automation & AI Layer',
    description: 'Intelligent agents and connected triggers reducing repetitive manual coordination.',
  },
  {
    title: 'Unified Digital Infrastructure',
    description: 'Web, mobile, and analytics speaking a single shared operational language.',
  },
];

export function VisionSection() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="vision"
      className="relative overflow-hidden bg-[#101827] py-20 text-white lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(85,198,232,0.12),transparent_55%)]"
      />

      <div className="relative mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#55C6E8]">Our Vision</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.2vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.02em] text-white">
              Beyond Digital Solutions. Towards Intelligent Business.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-[1.7] text-slate-300">
              <p>
                Our vision is to create an interconnected technology ecosystem where businesses can manage, automate and scale their operations through intelligent digital infrastructure.
              </p>
              <p>
                We are working towards a future where AI, automation and custom software work together as one unified business operating system.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#171C27] shadow-2xl shadow-black/35">
              {!imageFailed ? (
                <img
                  src={VISION_IMAGE_PATH}
                  alt="Interconnected modular dark glass platforms linked to a single central core with fine blue pathways representing a unified business operating system"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="aspect-[16/9] w-full object-cover object-center"
                />
              ) : (
                <div className="flex aspect-[16/9] w-full flex-col items-center justify-center bg-gradient-to-br from-[#171C27] to-[#101827] p-8 text-center">
                  <Network className="h-10 w-10 text-[#55C6E8]" aria-hidden="true" />
                  <p className="mt-4 font-display text-lg font-semibold text-white">
                    Unified Business Operating System
                  </p>
                </div>
              )}
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 border-t border-white/10 pt-10 md:grid-cols-3">
          {ECOSYSTEM_PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.title} delayMs={idx * 70}>
              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {pillar.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
