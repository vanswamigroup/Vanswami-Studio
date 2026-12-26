import { ArrowLeft } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface NotFoundPageProps {
  onGoHome: () => void;
}

export function NotFoundPage({ onGoHome }: NotFoundPageProps) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#101827] px-6 text-center text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-architectural-grid opacity-45"
      />
      <div className="relative flex flex-col items-center max-w-md">
        <img
          src={SITE_CONFIG.logos.square}
          alt="Vanswami logo"
          width={1080}
          height={1080}
          className="h-24 w-24 object-contain mix-blend-lighten select-none"
        />
        <h1 className="mt-4 font-display text-6xl font-bold tracking-tight text-white tabular-nums">
          404
        </h1>
        <h2 className="mt-3 font-display text-2xl font-semibold text-white">
          Page Not Found
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          The page you are looking for does not exist or may have moved. Return to the main Vanswami site to explore our services and solutions.
        </p>
        <button
          type="button"
          onClick={onGoHome}
          className="mt-8 inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#4169E1] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3358CC] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return to Home</span>
        </button>
      </div>
    </main>
  );
}
