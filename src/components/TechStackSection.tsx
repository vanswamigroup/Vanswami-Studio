import { useState } from 'react';
import {
  TECH_CATEGORIES,
  TECH_ITEMS,
  type TechCategoryId,
} from '../data/technologies';
import { Reveal } from './Reveal';
import { TechLogo } from './TechLogo';

export function TechStackSection() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | TechCategoryId>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? TECH_CATEGORIES
      : TECH_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="technology"
      className="border-y border-slate-200/80 bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <p className="text-sm font-semibold text-[#4169E1]">Technology Stack</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.2vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#101827]">
              Powered by Modern Technology.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4E5A6E]">
              Selected frameworks, databases, and AI tools chosen for maintainability, speed, and real-world reliability across business software.
            </p>
          </Reveal>

          <div
            role="tablist"
            aria-label="Filter technology stack by category"
            className="flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F7F8FA] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#101827] text-white'
                  : 'text-[#4E5A6E] hover:text-[#101827]'
              }`}
            >
              All
            </button>
            {TECH_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === category.id
                    ? 'bg-[#101827] text-white'
                    : 'text-[#4E5A6E] hover:text-[#101827]'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-14 space-y-12">
          {visibleCategories.map((category) => {
            const items = TECH_ITEMS.filter((item) => item.category === category.id);
            return (
              <Reveal key={category.id}>
                <div className="grid gap-6 border-t border-slate-200 pt-8 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-4">
                    <h3 className="font-display text-lg font-bold text-[#101827]">
                      {category.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4E5A6E]">
                      {category.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-8">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="group flex items-start gap-3.5 rounded-lg border border-slate-200/90 bg-[#F7F8FA] p-4 transition-colors duration-150 hover:border-slate-300 hover:bg-white"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-[#101827] transition-colors group-hover:text-[#4169E1]">
                          <TechLogo id={item.id} className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-display text-sm font-semibold text-[#101827] truncate">
                            {item.name}
                          </p>
                          <p className="mt-0.5 text-xs leading-snug text-[#4E5A6E]">
                            {item.summary}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
