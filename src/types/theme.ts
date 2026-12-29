export type ThemeId =
  | 'glacier-light'
  | 'midnight-azure'
  | 'alabaster-pure'
  | 'obsidian-noir'
  | 'emerald-botanical'
  | 'deep-forest'
  | 'amber-sunlight'
  | 'terracotta-clay'
  | 'rose-quartz'
  | 'crimson-velvet'
  | 'teal-ocean'
  | 'indigo-dusk'
  | 'lavender-mist'
  | 'nordic-slate'
  | 'matcha-cream';

export type ColorMode = 'light' | 'dark';

export interface ThemeDefinition {
  id: ThemeId;
  name: string;
  tagline: string;
  mode: ColorMode;
  group: 'base' | 'monochrome' | 'editorial';
  themeColorMeta: string;
  shikiTheme: 'github-light' | 'github-dark-dimmed';
  swatches: [string, string, string];
}
