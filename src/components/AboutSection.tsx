import { SITE_CONFIG } from '../config/site';
import { Reveal } from './Reveal';

const HIGHLIGHTS = [
  {
    index: '01',
    title: 'Innovation with Purpose',
    description:
      'Every technical choice is grounded in solving real operational friction and opening durable opportunities for your business.',
  },
  {
    index: '02',
    title: 'Technology That Works',
    description:
      'We prioritize dependable architecture, intuitive interfaces, and clean maintainability over fleeting hype.',
  },
  {
    index: '03',
    title: 'Growth Without Boundaries',
    description:
      'Modular foundations built so your systems adapt smoothly whether you serve local customers or international markets.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="bg-[#F7F8FA] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="mb-7 inline-flex overflow-hidden rounded-xl border border-black/10 bg-[#14110f] p-3 shadow-sm">
              <img
                src={SITE_CONFIG.logos.square}
                alt="Vanswami official stacked logo"
                width={1080}
                height={1080}
                className="h-24 w-24 object-contain sm:h-28 sm:w-28"
              />
            </div>
            <p className="text-sm font-semibold text-[#4169E1]">About Vanswami</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.2vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#101827]">
              Building What Comes Next.
            </h2>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="space-y-5 text-base leading-[1.7] text-[#334155] lg:text-[17px]">
              <p>
                At Vanswami, we believe technology should do more than solve problems. It should create opportunities.
              </p>
              <p>
                We bring together software development, AI automation, digital experiences and intelligent systems to help businesses adapt, operate and grow in an evolving digital world.
              </p>
              <p>
                Our approach combines thoughtful strategy, practical innovation and reliable execution.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Three unboxed editorial highlights separated by crisp hairline rules */}
        <div className="mt-16 grid gap-10 border-t border-slate-300/70 pt-10 md:grid-cols-3 md:gap-8">
          {HIGHLIGHTS.map((item, idx) => (
            <Reveal key={item.title} delayMs={idx * 70}>
              <div className="flex flex-col">
                <span className="font-display text-sm font-semibold tabular-nums text-[#4169E1]">
                  {item.index}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.015em] text-[#101827]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#4E5A6E]">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
