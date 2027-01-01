const REPO_URL = 'https://github.com/owem11/nirvana-lucid-control';
const RELEASES_URL = 'https://github.com/owem11/nirvana-lucid-control/releases';

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-xs text-[#52525B] sm:flex-row sm:px-8">
        <p className="text-center sm:text-left">
          <span className="font-semibold text-[#0A0A0A]">Nirvana Lucid Control</span> — Open-source companion app for Windows.
        </p>

        <div className="flex items-center gap-2.5">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#0A0A0A] transition-colors hover:text-[#DC2626]"
          >
            GitHub Repo
          </a>
          <span aria-hidden="true">·</span>
          <a
            href={RELEASES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#0A0A0A] transition-colors hover:text-[#DC2626]"
          >
            Releases
          </a>
        </div>
      </div>
    </footer>
  );
}
