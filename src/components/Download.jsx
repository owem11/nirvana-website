import { useEffect, useState } from 'react';
import { ArrowDownToLine, ExternalLink, FileArchive, Package } from 'lucide-react';

const RELEASES_API =
  'https://api.github.com/repos/owem11/nirvana-lucid-control/releases/latest';
const RELEASES_PAGE =
  'https://github.com/owem11/nirvana-lucid-control/releases/latest';
const REPO_URL = 'https://github.com/owem11/nirvana-lucid-control';

function formatMB(bytes) {
  if (!bytes || typeof bytes !== 'number') return null;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function Download() {
  const [status, setStatus] = useState('loading'); // 'loading' | 'ready' | 'fallback'
  const [version, setVersion] = useState(null);
  const [installer, setInstaller] = useState(null);
  const [portable, setPortable] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadLatestRelease() {
      try {
        const res = await fetch(RELEASES_API, {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' },
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();

        const assets = Array.isArray(data?.assets) ? data.assets : [];
        const exeAsset = assets.find((a) =>
          typeof a?.name === 'string' ? a.name.toLowerCase().endsWith('.exe') : false,
        );
        const zipAsset = assets.find((a) =>
          typeof a?.name === 'string' ? a.name.toLowerCase().endsWith('.zip') : false,
        );

        if (data?.tag_name) setVersion(data.tag_name);

        if (exeAsset || zipAsset) {
          setInstaller(exeAsset ?? null);
          setPortable(zipAsset ?? null);
          setStatus('ready');
        } else {
          setStatus('fallback');
        }
      } catch (err) {
        if (err?.name === 'AbortError') return;
        setStatus('fallback');
      }
    }

    loadLatestRelease();
    return () => controller.abort();
  }, []);

  return (
    <section
      id="download"
      className="mx-auto max-w-4xl scroll-mt-20 px-5 py-24 text-center sm:px-8 md:py-32"
    >
      <div className="reveal-heading flex flex-col items-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E7] bg-[#F6F6F7] px-3.5 py-1 text-xs font-semibold text-[#0A0A0A]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" aria-hidden="true" />
          <span>{version ? `Latest Release · ${version}` : 'Windows 10 / 11'}</span>
        </div>

        <h2 className="font-display mt-5 text-4xl font-bold tracking-[-0.03em] text-[#0A0A0A] sm:text-6xl">
          Ready for Windows 11<span className="text-[#DC2626]">.</span>
        </h2>

        <p className="mt-4 max-w-lg text-base leading-relaxed text-[#52525B]">
          Download the installer or portable archive directly from GitHub Releases. Free, lightweight, and open-source.
        </p>

        {/* Action area */}
        <div className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
          {status === 'loading' && (
            <div className="flex flex-wrap items-center justify-center gap-3" aria-busy="true">
              <div className="h-12 w-52 animate-pulse rounded-full bg-[#F6F6F7] border border-[#E5E5E7]" />
              <div className="h-12 w-48 animate-pulse rounded-full bg-[#F6F6F7] border border-[#E5E5E7]" />
            </div>
          )}

          {status === 'ready' && (
            <>
              {installer && (
                <a
                  href={installer.browser_download_url}
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0A0A0A] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#DC2626]"
                >
                  <Package className="h-4 w-4" />
                  <span>Installer (.exe)</span>
                  {formatMB(installer.size) && (
                    <span className="text-xs font-normal text-white/70">
                      {formatMB(installer.size)}
                    </span>
                  )}
                </a>
              )}

              {portable && (
                <a
                  href={portable.browser_download_url}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#E5E5E7] bg-white px-7 py-3.5 text-sm font-semibold text-[#0A0A0A] transition-colors hover:border-[#0A0A0A]"
                >
                  <FileArchive className="h-4 w-4" />
                  <span>Portable (.zip)</span>
                  {formatMB(portable.size) && (
                    <span className="text-xs font-normal text-[#52525B]">
                      {formatMB(portable.size)}
                    </span>
                  )}
                </a>
              )}
            </>
          )}

          {status === 'fallback' && (
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={RELEASES_PAGE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0A0A0A] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#DC2626]"
              >
                <ArrowDownToLine className="h-4 w-4" />
                <span>Download Latest Release</span>
              </a>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E5E5E7] bg-white px-6 py-3.5 text-sm font-semibold text-[#0A0A0A] transition-colors hover:border-[#0A0A0A]"
              >
                <ExternalLink className="h-4 w-4" />
                <span>View Repo</span>
              </a>
            </div>
          )}
        </div>

        <p className="mt-6 max-w-md text-xs leading-relaxed text-[#52525B]">
          Supports Windows 10/11. Because this app is open-source and unsigned, Windows SmartScreen may show a prompt — click More info → Run anyway.
        </p>
      </div>
    </section>
  );
}
