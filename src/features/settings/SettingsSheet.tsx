import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Check, Globe, Moon, Palette, Search, Sun, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { THEMES } from '../theme/themes.registry';
import { useTheme } from '../theme/ThemeProvider';
import { useLanguage } from '../i18n/LanguageContext';

export function SettingsSheet({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const { themeId, colorMode, setTheme, toggleLightDark } = useTheme();
  const { languages, currentCode, setLanguage, isSwitching } = useLanguage();
  const [themeTab, setThemeTab] = useState<'all' | 'light' | 'dark'>('all');
  const [langQuery, setLangQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const filteredThemes = useMemo(() => {
    if (themeTab === 'all') return THEMES;
    return THEMES.filter((item) => item.mode === themeTab);
  }, [themeTab]);

  const filteredLanguages = useMemo(() => {
    const q = langQuery.trim().toLowerCase();
    if (!q) return languages;
    return languages.filter(
      (lang) =>
        lang.nativeName.toLowerCase().includes(q) ||
        lang.englishName.toLowerCase().includes(q) ||
        lang.code.toLowerCase().includes(q),
    );
  }, [languages, langQuery]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[110] flex items-end justify-center sm:items-start sm:justify-end sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label={t('nav.settingsTitle')}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.01 : 0.18 }}
            onClick={onClose}
            className="absolute inset-0"
            style={{ background: 'rgba(15, 23, 42, 0.36)', backdropFilter: 'blur(4px)' }}
          />

          <motion.div
            initial={
              reduced
                ? { opacity: 0 }
                : { opacity: 0, transform: 'translateY(16px) scale(0.97)' }
            }
            animate={
              reduced
                ? { opacity: 1 }
                : { opacity: 1, transform: 'translateY(0px) scale(1)' }
            }
            exit={
              reduced
                ? { opacity: 0 }
                : { opacity: 0, transform: 'translateY(12px) scale(0.97)' }
            }
            transition={{ duration: reduced ? 0.01 : 0.24, ease: [0.23, 1, 0.32, 1] }}
            className="glass-surface relative z-10 flex max-h-[88dvh] w-full flex-col overflow-hidden rounded-t-[28px] sm:mt-16 sm:max-w-[440px] sm:rounded-[26px]"
            style={{ background: 'var(--bg-surface)' }}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b px-5 py-4" style={{ borderColor: 'var(--border-divider)' }}>
              <div>
                <h2 className="text-base font-extrabold" style={{ color: 'var(--text-primary)' }}>
                  {t('nav.settingsTitle')}
                </h2>
                <p className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {t('settings.subtitle')}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup pengaturan"
                className="btn-press inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border"
                style={{ borderColor: 'var(--border-control)', background: 'var(--bg-subtle)', color: 'var(--text-primary)' }}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
              {/* Section 1: 15 Color Themes */}
              <section aria-labelledby="settings-themes-heading">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h3 id="settings-themes-heading" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                    <Palette size={16} aria-hidden="true" />
                    {t('settings.themesHeading')}
                  </h3>
                  <button
                    type="button"
                    onClick={toggleLightDark}
                    className="btn-press inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3 text-xs font-semibold"
                    style={{ borderColor: 'var(--border-control)', background: 'var(--bg-subtle)', color: 'var(--text-primary)' }}
                  >
                    {colorMode === 'light' ? <Moon size={14} aria-hidden="true" /> : <Sun size={14} aria-hidden="true" />}
                    {colorMode === 'light' ? 'Gelap' : 'Terang'}
                  </button>
                </div>

                {/* Filter mode tabs */}
                <div className="mb-3 grid grid-cols-3 gap-1.5 rounded-xl p-1" style={{ background: 'var(--bg-subtle)' }}>
                  {(
                    [
                      ['all', 'Semua (15)'],
                      ['light', t('settings.lightMode')],
                      ['dark', t('settings.darkMode')],
                    ] as const
                  ).map(([id, label]) => {
                    const active = themeTab === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setThemeTab(id)}
                        className="min-h-[36px] rounded-lg px-2 text-xs font-semibold transition-colors"
                        style={{
                          background: active ? 'var(--bg-surface)' : 'transparent',
                          color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                          boxShadow: active ? 'var(--shadow-subtle)' : 'none',
                        }}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {filteredThemes.map((item) => {
                    const active = item.id === themeId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setTheme(item.id)}
                        aria-pressed={active}
                        className="btn-press flex min-h-[52px] items-center justify-between gap-2 rounded-xl border px-3 py-2 text-start"
                        style={{
                          borderColor: active ? 'var(--accent)' : 'var(--border-divider)',
                          background: active ? 'var(--accent-soft-bg)' : 'var(--bg-surface)',
                          color: active ? 'var(--accent-soft-fg)' : 'var(--text-primary)',
                        }}
                      >
                        <span className="min-w-0">
                          <span className="mb-1 flex items-center gap-1.5">
                            {item.swatches.map((hex, i) => (
                              <span
                                key={`${item.id}-sw-${i}`}
                                className="inline-block h-3 w-3 rounded-full border"
                                style={{ backgroundColor: hex, borderColor: 'rgba(100,116,139,0.45)' }}
                                aria-hidden="true"
                              />
                            ))}
                          </span>
                          <span className="block truncate text-xs font-bold">{item.name}</span>
                        </span>
                        {active && <Check size={15} aria-hidden="true" className="shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Section 2: Top 100 World Languages */}
              <section aria-labelledby="settings-lang-heading" className="border-t pt-5" style={{ borderColor: 'var(--border-divider)' }}>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h3 id="settings-lang-heading" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                    <Globe size={16} aria-hidden="true" />
                    {t('settings.languageHeading')}
                  </h3>
                  {isSwitching && (
                    <span className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
                      Memuat...
                    </span>
                  )}
                </div>

                <label className="relative mb-3 block">
                  <span className="sr-only">{t('settings.languageSearchPlaceholder')}</span>
                  <Search
                    size={15}
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5"
                    style={{ color: 'var(--text-secondary)' }}
                  />
                  <input
                    type="search"
                    value={langQuery}
                    onChange={(e) => setLangQuery(e.target.value)}
                    placeholder={t('settings.languageSearchPlaceholder')}
                    className="min-h-[44px] w-full rounded-xl border ps-10 pe-3 text-sm"
                    style={{
                      background: 'var(--bg-subtle)',
                      borderColor: 'var(--border-control)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </label>

                <div className="max-h-56 space-y-1 overflow-y-auto rounded-xl border p-1.5" style={{ borderColor: 'var(--border-divider)', background: 'var(--bg-subtle)' }}>
                  {filteredLanguages.length === 0 ? (
                    <p className="py-4 text-center text-xs" style={{ color: 'var(--text-secondary)' }}>
                      {t('settings.noLanguageMatch')}
                    </p>
                  ) : (
                    filteredLanguages.map((lang) => {
                      const active = lang.code === currentCode;
                      return (
                        <button
                          key={lang.code}
                          type="button"
                          onClick={() => {
                            void setLanguage(lang.code);
                          }}
                          className="flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg px-3 py-1.5 text-start text-xs transition-colors"
                          style={{
                            background: active ? 'var(--accent-soft-bg)' : 'transparent',
                            color: active ? 'var(--accent-soft-fg)' : 'var(--text-primary)',
                          }}
                        >
                          <span className="min-w-0">
                            <span className="block truncate font-bold">{lang.nativeName}</span>
                            <span className="block truncate opacity-80">
                              {lang.englishName} ({lang.code})
                            </span>
                          </span>
                          <span className="flex shrink-0 items-center gap-1.5 font-mono text-[10px]">
                            {lang.dir === 'rtl' && (
                              <span className="rounded px-1.5 py-0.5 font-bold" style={{ background: 'var(--info-bg)', color: 'var(--info-fg)' }}>
                                RTL
                              </span>
                            )}
                            {active && <Check size={14} aria-hidden="true" />}
                          </span>
                        </button>
                      );
                    })
                  )}
                </div>
              </section>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
