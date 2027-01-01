import { useState } from 'react';
import { Github, Menu, X } from 'lucide-react';

const REPO_URL = 'https://github.com/owem11/nirvana-lucid-control';

const NAV_LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#notch', label: 'Notch' },
  { href: '#download', label: 'Download' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleAnchorClick = (e, href) => {
    const targetId = href.replace(/^#/, '');
    const el = document.getElementById(targetId);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', href);
    }
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E5E7] bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Left: Wordmark */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            window.history.replaceState(null, '', window.location.pathname);
            setMobileOpen(false);
          }}
          className="font-display inline-flex items-baseline text-lg font-bold tracking-tight text-[#0A0A0A] whitespace-nowrap"
        >
          <span>Nirvana Lucid</span>
          <span
            className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-[#DC2626]"
            aria-hidden="true"
          />
        </a>

        {/* Center: Desktop anchor links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleAnchorClick(e, link.href)}
              className="text-sm font-medium text-[#52525B] transition-colors hover:text-[#0A0A0A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: GitHub + compact Download pill */}
        <div className="flex items-center gap-3">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Nirvana Lucid Control on GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5E7] text-[#0A0A0A] transition-colors hover:border-[#0A0A0A]"
          >
            <Github className="h-4 w-4" />
          </a>

          <a
            href="#download"
            onClick={(e) => handleAnchorClick(e, '#download')}
            className="hidden items-center gap-1.5 rounded-full bg-[#0A0A0A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#DC2626] sm:inline-flex"
          >
            Download
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5E7] text-[#0A0A0A] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Minimal mobile dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#E5E5E7] bg-white px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleAnchorClick(e, link.href)}
                className="text-sm font-medium text-[#0A0A0A] transition-colors hover:text-[#DC2626]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#download"
              onClick={(e) => handleAnchorClick(e, '#download')}
              className="mt-1 inline-flex w-fit items-center justify-center rounded-full bg-[#0A0A0A] px-5 py-2.5 text-xs font-semibold text-white"
            >
              Download for Windows
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
