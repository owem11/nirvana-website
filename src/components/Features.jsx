import { useState } from 'react';

export default function Features() {
  const [flyoutView, setFlyoutView] = useState('compact');

  return (
    <section
      id="features"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8 md:py-28"
    >
      <div className="reveal-heading max-w-2xl">
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#52525B]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" aria-hidden="true" />
          Features
        </p>
        <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] text-[#0A0A0A] sm:text-5xl">
          Everything your earbuds need. Right on your desktop.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[#52525B]">
          Designed to feel native to Windows 11 — fast, minimal, and free of background bloat.
        </p>
      </div>

      {/* Balanced Responsive Bento Grid (5 cards, zero overview_dark.png) */}
      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Card 1: At-a-Glance Dashboard (Wide 7 cols) */}
        <article className="feature-card flex flex-col justify-between rounded-3xl border border-[#E5E5E7] bg-[#F6F6F7] p-6 sm:p-8 lg:col-span-7">
          <div>
            <h3 className="font-display text-xl font-bold tracking-tight text-[#0A0A0A] sm:text-2xl">
              At-a-Glance Dashboard
            </h3>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#52525B]">
              Live Left, Case, and Right battery rings and connection status in a clean, light-mode window.
            </p>
          </div>
          <div className="mt-6 flex items-center justify-center">
            <img
              src="/screenshots/overview.png"
              alt="Nirvana Lucid Control At-a-Glance Dashboard showing Left, Case, and Right battery rings"
              loading="lazy"
              className="h-auto w-full rounded-xl border border-neutral-200 bg-white shadow-lg"
            />
          </div>
        </article>

        {/* Card 2: Taskbar Flyout (Tall 5 cols with Compact / With Media toggle) */}
        <article className="feature-card flex flex-col justify-between rounded-3xl border border-[#E5E5E7] bg-[#F6F6F7] p-6 sm:p-8 lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-bold tracking-tight text-[#0A0A0A] sm:text-2xl">
                  Taskbar Flyout
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                  <span className="font-medium text-[#0A0A0A]">Win+A</span> style bottom-slide flyout for instant controls.
                </p>
              </div>
            </div>

            {/* Static Pill Toggle: Compact / With Media */}
            <div
              className="mt-4 inline-flex items-center rounded-full border border-[#E5E5E7] bg-white p-1"
              role="group"
              aria-label="Taskbar flyout screenshot mode"
            >
              <button
                type="button"
                onClick={() => setFlyoutView('compact')}
                aria-pressed={flyoutView === 'compact'}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  flyoutView === 'compact'
                    ? 'bg-[#0A0A0A] text-white'
                    : 'text-[#52525B] hover:text-[#0A0A0A]'
                }`}
              >
                Compact
              </button>
              <button
                type="button"
                onClick={() => setFlyoutView('media')}
                aria-pressed={flyoutView === 'media'}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  flyoutView === 'media'
                    ? 'bg-[#0A0A0A] text-white'
                    : 'text-[#52525B] hover:text-[#0A0A0A]'
                }`}
              >
                With Media
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-1 items-center justify-center">
            <img
              src={
                flyoutView === 'compact'
                  ? '/screenshots/flyout.png'
                  : '/screenshots/flyout_light.png'
              }
              alt={
                flyoutView === 'compact'
                  ? 'Compact taskbar flyout showing battery, SpeakThru, modes, and volume'
                  : 'Taskbar flyout with integrated media playback card'
              }
              loading="lazy"
              className="max-h-[420px] w-auto max-w-full rounded-xl border border-neutral-200 bg-white object-contain shadow-lg"
            />
          </div>
        </article>

        {/* Card 3: Listening Modes (6 cols) */}
        <article className="feature-card flex flex-col justify-between rounded-3xl border border-[#E5E5E7] bg-[#F6F6F7] p-6 sm:p-8 lg:col-span-6">
          <div>
            <h3 className="font-display text-xl font-bold tracking-tight text-[#0A0A0A] sm:text-2xl">
              Listening Modes
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
              Instant switching between ANC, Ambient, Normal, and SpeakThru.
            </p>
          </div>
          <div className="mt-6 flex items-center justify-center">
            <img
              src="/screenshots/modes.png"
              alt="Listening modes view for switching between ANC, Ambient, Normal, and SpeakThru"
              loading="lazy"
              className="h-auto w-full rounded-xl border border-neutral-200 bg-white shadow-lg"
            />
          </div>
        </article>

        {/* Card 4: Custom Sound EQ (6 cols) */}
        <article className="feature-card flex flex-col justify-between rounded-3xl border border-[#E5E5E7] bg-[#F6F6F7] p-6 sm:p-8 lg:col-span-6">
          <div>
            <h3 className="font-display text-xl font-bold tracking-tight text-[#0A0A0A] sm:text-2xl">
              Custom Sound EQ
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
              Built-in presets and a clean visual equalizer curve.
            </p>
          </div>
          <div className="mt-6 flex items-center justify-center">
            <img
              src="/screenshots/soundeq.png"
              alt="Custom Sound EQ screen with built-in presets and visual equalizer curve"
              loading="lazy"
              className="h-auto w-full rounded-xl border border-neutral-200 bg-white shadow-lg"
            />
          </div>
        </article>

        {/* Card 5: Personalise (Full width 12 cols, split nicely on desktop) */}
        <article className="feature-card grid grid-cols-1 items-center gap-6 rounded-3xl border border-[#E5E5E7] bg-[#F6F6F7] p-6 sm:p-8 lg:col-span-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h3 className="font-display text-xl font-bold tracking-tight text-[#0A0A0A] sm:text-2xl">
              Personalise
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
              Accent colors, startup behavior, and synced Light/Dark themes in-app.
            </p>
          </div>
          <div className="lg:col-span-8">
            <img
              src="/screenshots/personalise.png"
              alt="Personalise settings screen with accent colors, startup options, and theme syncing"
              loading="lazy"
              className="h-auto w-full rounded-xl border border-neutral-200 bg-white shadow-lg"
            />
          </div>
        </article>
      </div>
    </section>
  );
}
