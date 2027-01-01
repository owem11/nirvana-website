const NOTCH_STATES = [
  {
    src: '/screenshots/notch_collapsed.png',
    title: 'Compact',
    caption: 'Minimal track info & playback controls.',
    imgClass: 'max-w-[340px] w-full h-auto',
  },
  {
    src: '/screenshots/notch_opened.png',
    title: 'Expanded Media',
    caption: 'Album art, scrubber, and media controls.',
    imgClass: 'max-w-[420px] w-full h-auto',
  },
  {
    src: '/screenshots/notch_battery.png',
    title: 'Battery Popover',
    caption: 'Instant Left, Case, and Right battery readout.',
    imgClass: 'max-w-[420px] w-full h-auto',
  },
];

export default function NotchShowcase() {
  return (
    <section
      id="notch"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-10 sm:px-8 md:py-16"
    >
      <div className="reveal-heading rounded-3xl bg-[#0A0A0A] px-6 py-14 text-white sm:px-10 md:px-14 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">
            <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" aria-hidden="true" />
            Notch Overlay
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
            A notch that actually helps.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-neutral-400 sm:text-base">
            Hover or glance at the top of your screen for live playback, volume, and earbud battery levels without switching windows.
          </p>
        </div>

        {/* 3 Real Notch States */}
        <div className="mt-14 grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Compact (Full row centered at top for real visual hierarchy) */}
          <div className="feature-card flex flex-col items-center text-center lg:col-span-12">
            <div className="flex w-full max-w-lg items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-8">
              <img
                src={NOTCH_STATES[0].src}
                alt="Compact notch overlay state showing minimal track info and playback controls"
                loading="lazy"
                className={NOTCH_STATES[0].imgClass}
              />
            </div>
            <h3 className="font-display mt-4 text-base font-semibold text-white">
              {NOTCH_STATES[0].title}
            </h3>
            <p className="mt-1 text-sm text-neutral-400">{NOTCH_STATES[0].caption}</p>
          </div>

          {/* Expanded Media & Battery Popover side by side */}
          {NOTCH_STATES.slice(1).map((state) => (
            <div
              key={state.title}
              className="feature-card flex flex-col items-center text-center lg:col-span-6"
            >
              <div className="flex w-full items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-8">
                <img
                  src={state.src}
                  alt={`${state.title} notch overlay state`}
                  loading="lazy"
                  className={state.imgClass}
                />
              </div>
              <h3 className="font-display mt-4 text-base font-semibold text-white">
                {state.title}
              </h3>
              <p className="mt-1 text-sm text-neutral-400">{state.caption}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
