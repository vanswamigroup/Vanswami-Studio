import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Layers, X } from 'lucide-react';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '../data/projects';
import { Reveal } from './Reveal';

interface PortfolioSectionProps {
  onDiscussSimilar: (serviceTopic: string) => void;
}

export function PortfolioSection({ onDiscussSimilar }: PortfolioSectionProps) {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedProject) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedProject]);

  return (
    <section id="work" className="bg-[#F7F8FA] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold text-[#4169E1]">Our Work</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.2vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#101827]">
              Turning Ideas Into Digital Experiences.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4E5A6E]">
              Explore our selected digital projects, concepts and solutions. Entries below currently showcase internal reference architectures while future client launches are added as they publish.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delayMs={idx * 70}>
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors duration-200 hover:border-slate-300">
                <div className="relative overflow-hidden bg-[#101827]">
                  {!failedImages[project.id] ? (
                    <img
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="aspect-[4/3] w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-[#171C27] to-[#101827] p-6 text-center text-white">
                      <Layers className="h-8 w-8 text-[#55C6E8]" aria-hidden="true" />
                      <p className="mt-3 font-display text-sm font-semibold">
                        {project.title}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 lg:p-7">
                  <div>
                    <p className="text-xs font-medium text-[#4E5A6E]">
                      <span>{project.kind}</span>
                      <span className="mx-2 text-slate-300" aria-hidden="true">
                        ·
                      </span>
                      <span>{project.industry}</span>
                    </p>

                    <h3 className="mt-2.5 font-display text-xl font-bold tracking-[-0.015em] text-[#101827]">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#4E5A6E]">
                      {project.description}
                    </p>

                    <p className="mt-5 border-t border-slate-100 pt-4 text-xs leading-relaxed text-[#334155]">
                      {project.servicesProvided.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#101827] transition-colors hover:text-[#4169E1] cursor-pointer"
                    >
                      <span>View Details</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1 text-sm font-semibold text-[#4169E1] transition-colors hover:text-[#101827]"
                      >
                        <span>View Project</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Interactive Project / Concept Preview Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101827]/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-[#101827]">
              {!failedImages[selectedProject.id] ? (
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="aspect-[16/9] w-full object-cover object-center"
                />
              ) : (
                <div className="flex aspect-[16/9] w-full items-center justify-center bg-[#171C27]">
                  <Layers className="h-10 w-10 text-[#55C6E8]" aria-hidden="true" />
                </div>
              )}

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#101827]/85 text-white transition-colors hover:bg-[#101827] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-medium text-[#4E5A6E]">
                <span>{selectedProject.kind} Showcase</span>
                <span className="mx-2 text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span>{selectedProject.industry}</span>
              </p>

              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#101827]"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-4 text-[15px] leading-relaxed text-[#334155]">
                {selectedProject.description}
              </p>

              <div className="mt-6 border-t border-slate-200 pt-5">
                <h4 className="font-display text-sm font-semibold text-[#101827]">
                  Core Architecture Focus
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm text-[#4E5A6E]">
                  {selectedProject.architectureHighlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4169E1]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-5 text-sm text-[#4E5A6E]">
                <span className="font-semibold text-[#101827]">Capabilities: </span>
                <span>{selectedProject.servicesProvided.join(' · ')}</span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const topic = selectedProject.inquiryService;
                    setSelectedProject(null);
                    onDiscussSimilar(topic);
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#4169E1] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3358CC] cursor-pointer"
                >
                  <span>Discuss a Similar Build</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#101827] transition-colors hover:bg-slate-50"
                  >
                    <span>View Live Project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
