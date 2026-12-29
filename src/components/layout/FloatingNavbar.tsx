import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { resolveStaticUrl } from '../../utils/baseUrl';
import { CssSearchBar } from '../../features/search/CssSearchBar';
import { SettingsSheet } from '../../features/settings/SettingsSheet';
import { useTheme } from '../../features/theme/ThemeProvider';
import { LiquidGooeyNav } from './LiquidGooeyNav';

export function FloatingNavbar() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const { theme } = useTheme();
  const [settingsOpen, setSettingsOpen] = useState(false);

  const hideMobileBottomBar = pathname.startsWith('/quiz/play/');
  const logoUrl = resolveStaticUrl('images/logo-s3-primary.jpg');

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t('nav.skipToContent')}
      </a>

      {/* Desktop Floating Pill Liquid Glass Navbar (centered at top) */}
      <header className="pointer-events-none fixed inset-x-0 top-3.5 z-50 hidden px-4 lg:block">
        <div
          className="glass-bar pointer-events-auto mx-auto flex h-[66px] max-w-[1180px] items-center justify-between gap-3 rounded-full px-3"
        >
          {/* Brand Logo */}
          <Link
            to="/"
            className="btn-press flex shrink-0 items-center gap-2.5 rounded-full pe-2"
            aria-label={t('brand.name')}
          >
            <img
              src={logoUrl}
              alt="Logo Semester 3"
              width={40}
              height={40}
              className="h-10 w-10 rounded-[12px] object-cover"
            />
            <span className="hidden xl:block">
              <span className="block text-sm font-extrabold leading-tight" style={{ color: 'var(--text-primary)' }}>
                {t('brand.short')}
              </span>
              <span className="block text-[11px] leading-tight" style={{ color: 'var(--text-secondary)' }}>
                {t('brand.tagline')}
              </span>
            </span>
          </Link>

          {/* Center 5-item Liquid Gooey Navigation */}
          <div className="shrink-0">
            <LiquidGooeyNav variant="desktop-top" />
          </div>

          {/* Right: Pure CSS :focus-within Search + Unified Settings (15 Themes & 100 Languages) */}
          <div className="flex min-w-0 flex-1 items-center justify-end gap-2">
            <CssSearchBar />
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label={t('nav.settingsTitle')}
              className="btn-press inline-flex h-[44px] shrink-0 items-center gap-2 rounded-full border px-3.5 text-xs font-bold"
              style={{
                background: 'var(--accent-soft-bg)',
                color: 'var(--accent-soft-fg)',
                borderColor: 'var(--glass-specular)',
              }}
            >
              <span className="flex items-center -space-x-1" aria-hidden="true">
                {theme.swatches.slice(0, 2).map((hex, i) => (
                  <span
                    key={`hdr-sw-${i}`}
                    className="inline-block h-3 w-3 rounded-full border"
                    style={{ backgroundColor: hex, borderColor: 'rgba(100,116,139,0.5)' }}
                  />
                ))}
              </span>
              <SlidersHorizontal size={14} aria-hidden="true" />
              <span>{t('nav.settings')}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Compact Floating Top Bar (Logo + Pure CSS Search + 1 Settings Button, zero hamburger) */}
      <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 lg:hidden">
        <div className="glass-bar pointer-events-auto mx-auto flex h-[56px] w-full max-w-[560px] items-center gap-2 rounded-full px-2">
          <Link
            to="/"
            className="btn-press shrink-0 rounded-full"
            aria-label={t('brand.name')}
          >
            <img
              src={logoUrl}
              alt="Logo Semester 3"
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover"
            />
          </Link>

          <CssSearchBar expandedDefault className="max-w-none flex-1" />

          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            aria-label={t('nav.settingsTitle')}
            className="btn-press inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full border"
            style={{
              background: 'var(--accent-soft-bg)',
              color: 'var(--accent-soft-fg)',
              borderColor: 'var(--glass-specular)',
            }}
          >
            <SlidersHorizontal size={18} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile Bottom Floating Pill Bar (5 menu items with Gooey Liquid Droplet animation) */}
      {!hideMobileBottomBar && (
        <div
          className="pointer-events-none fixed inset-x-0 z-50 px-3 lg:hidden"
          style={{ bottom: 'calc(12px + env(safe-area-inset-bottom))' }}
        >
          <div className="pointer-events-auto">
            <LiquidGooeyNav variant="mobile-bottom" />
          </div>
        </div>
      )}

      <SettingsSheet open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
}
