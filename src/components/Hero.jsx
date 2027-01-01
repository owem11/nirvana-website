import { ArrowDownToLine, Github } from 'lucide-react';
import EarbudsStage from './EarbudsStage.jsx';

const REPO_URL = 'https://github.com/owem11/nirvana-lucid-control';

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-14 pb-20 sm:px-8 md:pt-20 md:pb-28">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Bold Tight-Tracked Copy & CTAs */}
        <div className="lg:col-span-6">
          <div className="hero-stagger mb-5 inline-flex items-center gap-2 rounded-full border border-[#E5E5E7] bg-[#F6F6F7] px-3.5 py-1.5 text-xs font-medium text-[#52525B]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" aria-hidden="true" />
            Native Windows 11 Companion
          </div>

          <h1 className="font-display text-5xl font-bold leading-[0.96] tracking-[-0.04em] text-[#0A0A0A] sm:text-6xl lg:text-7xl">
            <span className="hero-stagger block">Control your</span>
            <span className="hero-stagger block">
              Lucid<span className="text-[#DC2626]">.</span>
            </span>
          </h1>

          <p className="hero-stagger mt-6 max-w-md text-base leading-relaxed text-[#52525B] sm:text-lg">
            The native Windows 11 companion for boAt Nirvana Lucid. Battery, ANC, EQ, and notch controls—without the bloat.
          </p>

          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#download"
              onClick={(e) => {
                const el = document.getElementById('download');
                if (el) {
                  e.preventDefault();
                  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  window.history.replaceState(null, '', '#download');
                }
              }}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#0A0A0A] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#DC2626]"
            >
              <ArrowDownToLine className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              Download for Windows
            </a>

            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E7] bg-white px-5 py-3.5 text-sm font-semibold text-[#0A0A0A] transition-colors hover:border-[#0A0A0A]"
            >
              <Github className="h-4 w-4" />
              View on GitHub
            </a>
          </div>
        </div>

        {/* Right Column: Phase 2 Three.js Stage Placeholder */}
        <div className="hero-stagger lg:col-span-6">
          <EarbudsStage />
        </div>
      </div>
    </section>
  );
}
