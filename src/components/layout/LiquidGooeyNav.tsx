import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { BookOpen, Download, HelpCircle, Home, TrendingUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export interface NavItemDef {
  id: string;
  to: string;
  labelKey: string;
  shortLabelKey?: string;
  icon: 'home' | 'courses' | 'quiz' | 'downloads' | 'progress';
  matchPrefix: string;
}

const NAV_ITEMS: NavItemDef[] = [
  { id: 'home', to: '/', labelKey: 'nav.home', icon: 'home', matchPrefix: '/' },
  { id: 'courses', to: '/courses', labelKey: 'nav.courses', shortLabelKey: 'nav.coursesShort', icon: 'courses', matchPrefix: '/courses' },
  { id: 'quiz', to: '/quiz', labelKey: 'nav.quiz', icon: 'quiz', matchPrefix: '/quiz' },
  { id: 'downloads', to: '/downloads', labelKey: 'nav.downloads', icon: 'downloads', matchPrefix: '/downloads' },
  { id: 'progress', to: '/progress', labelKey: 'nav.progress', icon: 'progress', matchPrefix: '/progress' },
];

function renderNavIcon(kind: NavItemDef['icon'], size: number) {
  switch (kind) {
    case 'home':
      return <Home size={size} aria-hidden="true" />;
    case 'courses':
      return <BookOpen size={size} aria-hidden="true" />;
    case 'quiz':
      return <HelpCircle size={size} aria-hidden="true" />;
    case 'downloads':
      return <Download size={size} aria-hidden="true" />;
    case 'progress':
      return <TrendingUp size={size} aria-hidden="true" />;
  }
}

function getActiveIndex(pathname: string): number {
  if (pathname === '/') return 0;
  for (let i = 1; i < NAV_ITEMS.length; i++) {
    const item = NAV_ITEMS[i];
    if (item && pathname.startsWith(item.matchPrefix)) return i;
  }
  return -1;
}

/**
 * Gooey Liquid Droplet navigation bar adapted for both Desktop top floating pill
 * (droplet launches downward) and Mobile bottom floating pill (droplet launches upward).
 * Colors track active [data-theme] CSS variables across all 15 themes.
 */
export function LiquidGooeyNav({
  variant,
}: {
  variant: 'desktop-top' | 'mobile-bottom';
}) {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const reduced = useReducedMotion();
  const rawFilterId = useId();
  const filterId = `s3-goo-${rawFilterId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const activeIndex = useMemo(() => getActiveIndex(pathname), [pathname]);
  const prevIndexRef = useRef(activeIndex);
  const [pulseSeq, setPulseSeq] = useState(0);
  const [burstIndex, setBurstIndex] = useState(activeIndex >= 0 ? activeIndex : 0);

  useEffect(() => {
    if (activeIndex >= 0 && activeIndex !== prevIndexRef.current) {
      setBurstIndex(activeIndex);
      setPulseSeq((n) => n + 1);
      prevIndexRef.current = activeIndex;
    }
  }, [activeIndex]);

  const isMobileBottom = variant === 'mobile-bottom';
  const count = NAV_ITEMS.length;
  const percentCenter = (idx: number) => `${((idx + 0.5) / count) * 100}%`;
  const launchY = isMobileBottom ? -58 : 52;
  const activeItem = NAV_ITEMS[burstIndex] ?? NAV_ITEMS[0]!;

  return (
    <nav
      aria-label={isMobileBottom ? 'Navigasi utama bawah' : 'Navigasi utama'}
      className={
        isMobileBottom
          ? 'relative mx-auto w-full max-w-[392px] select-none'
          : 'relative flex items-center'
      }
    >
      {/* Hidden SVG Metaball Filter definition */}
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id={filterId} x="-35%" y="-140%" width="170%" height="380%">
            <feGaussianBlur in="SourceGraphic" stdDeviation={isMobileBottom ? 8 : 7} result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      {/* Gooey surface-tension layer (pill background + launching liquid droplet) */}
      {isMobileBottom && (
        <div
          className="pointer-events-none absolute inset-0 rounded-[36px]"
          style={{
            filter: reduced ? undefined : `url(#${filterId})`,
            backdropFilter: 'var(--glass-blur-mobile)',
            WebkitBackdropFilter: 'var(--glass-blur-mobile)',
          }}
          aria-hidden="true"
        >
          <div
            className="absolute inset-0 rounded-[36px]"
            style={{ background: 'var(--glass-goo-bg)' }}
          />
          {!reduced && pulseSeq > 0 && (
            <motion.div
              key={`mob-drop-${pulseSeq}`}
              initial={{ transform: 'translate(-50%, 0px) scale(0.84)' }}
              animate={{
                transform: [
                  'translate(-50%, 0px) scale(0.84)',
                  `translate(-50%, ${launchY * 0.56}px) scale(1.02)`,
                  `translate(-50%, ${launchY}px) scale(1.06)`,
                  `translate(-50%, ${launchY}px) scale(1.04)`,
                  `translate(-50%, ${launchY * 0.42}px) scale(0.96)`,
                  'translate(-50%, 0px) scale(0.84)',
                ],
              }}
              transition={{ duration: 0.64, times: [0, 0.2, 0.36, 0.54, 0.78, 1], ease: [0.23, 1, 0.32, 1] }}
              style={{
                position: 'absolute',
                top: '12px',
                left: percentCenter(burstIndex),
                width: '48px',
                height: '48px',
                borderRadius: '9999px',
                background: 'var(--glass-goo-bg)',
              }}
            />
          )}
        </div>
      )}

      {/* Desktop downward gooey droplet (rendered inside floating pill slot) */}
      {!isMobileBottom && !reduced && pulseSeq > 0 && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{ filter: `url(#${filterId})` }}
          aria-hidden="true"
        >
          <div className="absolute inset-x-0 top-1 bottom-1 rounded-full" style={{ background: 'transparent' }} />
          <motion.div
            key={`desk-drop-${pulseSeq}`}
            initial={{ transform: 'translate(-50%, 0px) scale(0.75)', opacity: 0.9 }}
            animate={{
              transform: [
                'translate(-50%, 0px) scale(0.75)',
                `translate(-50%, ${launchY * 0.55}px) scale(1.0)`,
                `translate(-50%, ${launchY}px) scale(1.05)`,
                `translate(-50%, ${launchY}px) scale(1.03)`,
                `translate(-50%, ${launchY * 0.35}px) scale(0.94)`,
                'translate(-50%, 0px) scale(0.75)',
              ],
              opacity: [0.88, 1, 1, 1, 0.95, 0],
            }}
            transition={{ duration: 0.62, times: [0, 0.2, 0.38, 0.54, 0.8, 1], ease: [0.23, 1, 0.32, 1] }}
            style={{
              position: 'absolute',
              top: '10px',
              left: percentCenter(burstIndex),
              width: '40px',
              height: '40px',
              borderRadius: '9999px',
              background: 'var(--accent-soft-bg)',
              boxShadow: '0 6px 18px -6px var(--svg-glow)',
            }}
          />
        </div>
      )}

      {/* Crisp active icon riding inside the detached droplet at apex */}
      {!reduced && pulseSeq > 0 && (
        <motion.div
          key={`ride-${variant}-${pulseSeq}`}
          initial={{ transform: 'translate(-50%, 0px) scale(0.7)', opacity: 0 }}
          animate={{
            transform: [
              'translate(-50%, 0px) scale(0.7)',
              `translate(-50%, ${launchY * 0.56}px) scale(1)`,
              `translate(-50%, ${launchY}px) scale(1.06)`,
              `translate(-50%, ${launchY}px) scale(1.04)`,
              `translate(-50%, ${launchY * 0.36}px) scale(0.95)`,
              'translate(-50%, 0px) scale(0.7)',
            ],
            opacity: [0, 1, 1, 1, 0.9, 0],
          }}
          transition={{ duration: isMobileBottom ? 0.64 : 0.62, times: [0, 0.2, 0.36, 0.54, 0.78, 1], ease: [0.23, 1, 0.32, 1] }}
          className="pointer-events-none absolute z-30 flex items-center justify-center rounded-full border"
          style={{
            top: isMobileBottom ? '14px' : '12px',
            left: percentCenter(burstIndex),
            width: isMobileBottom ? '44px' : '36px',
            height: isMobileBottom ? '44px' : '36px',
            color: 'var(--accent-strong)',
            borderColor: 'var(--glass-specular)',
          }}
          aria-hidden="true"
        >
          {renderNavIcon(activeItem.icon, isMobileBottom ? 20 : 17)}
        </motion.div>
      )}

      {/* Specular rim + interactive link grid */}
      <div
        className={
          isMobileBottom
            ? 'relative z-20 grid h-[72px] grid-cols-5 items-center rounded-[36px] border px-1.5'
            : 'relative z-20 grid grid-cols-5 items-center gap-0.5'
        }
        style={
          isMobileBottom
            ? {
                borderColor: 'var(--glass-specular)',
                boxShadow: 'var(--shadow-glass), 0 0 0 1px var(--glass-ring)',
              }
            : undefined
        }
      >
        {NAV_ITEMS.map((item, idx) => {
          const isActive = idx === activeIndex;
          const label = isMobileBottom && item.shortLabelKey ? t(item.shortLabelKey) : t(item.labelKey);
          return (
            <Link
              key={item.id}
              to={item.to}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => {
                setBurstIndex(idx);
                setPulseSeq((n) => n + 1);
                prevIndexRef.current = idx;
              }}
              className={
                isMobileBottom
                  ? 'btn-press relative flex min-h-[54px] flex-col items-center justify-center gap-1 rounded-full px-1 text-[10px] font-semibold'
                  : 'btn-press relative flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-[13px] font-semibold'
              }
              style={{
                color: isActive ? 'var(--accent-strong)' : 'var(--text-secondary)',
              }}
            >
              {isMobileBottom && (
                <span className="transition-transform duration-200" style={{ transform: isActive ? 'translateY(-1px)' : 'none' }}>
                  {renderNavIcon(item.icon, 19)}
                </span>
              )}
              <span className={isActive ? 'font-bold' : ''}>{label}</span>
            </Link>
          );
        })}

        {/* Sliding active indicator dot beneath the active item */}
        {activeIndex >= 0 && (
          <motion.span
            layout={false}
            animate={{ left: percentCenter(activeIndex) }}
            transition={
              reduced
                ? { duration: 0.01 }
                : { type: 'spring', stiffness: 360, damping: 28, mass: 0.65 }
            }
            aria-hidden="true"
            className="pointer-events-none absolute -translate-x-1/2 rounded-full"
            style={{
              bottom: isMobileBottom ? '6px' : '3px',
              width: isMobileBottom ? '6px' : '5px',
              height: isMobileBottom ? '6px' : '5px',
              background: 'var(--accent)',
            }}
          />
        )}
      </div>
    </nav>
  );
}
