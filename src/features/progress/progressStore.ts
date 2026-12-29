import type { LearningProgressState } from '../../types';

export const PROGRESS_KEY = 'sem3_progress_v1';

export function makeModuleKey(courseSlug: string, weekNumber: number, moduleType: 'teori' | 'praktikum'): string {
  return `${courseSlug}::w${weekNumber}::${moduleType}`;
}

export function loadProgress(): LearningProgressState {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<LearningProgressState>;
      return {
        schemaVersion: 1,
        completedModules: parsed.completedModules ?? {},
        practiceChecklist: parsed.practiceChecklist ?? {},
        updatedAt: parsed.updatedAt ?? new Date().toISOString(),
      };
    }
  } catch {
    // ignore storage errors
  }
  return {
    schemaVersion: 1,
    completedModules: {},
    practiceChecklist: {},
    updatedAt: new Date().toISOString(),
  };
}

export function saveProgress(next: LearningProgressState): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
  } catch {
    // ignore quota errors
  }
}

export function toggleModuleCompleted(courseSlug: string, weekNumber: number, moduleType: 'teori' | 'praktikum'): boolean {
  const current = loadProgress();
  const key = makeModuleKey(courseSlug, weekNumber, moduleType);
  const nextVal = !current.completedModules[key];
  current.completedModules[key] = nextVal;
  current.updatedAt = new Date().toISOString();
  saveProgress(current);
  window.dispatchEvent(new CustomEvent('sem3-progress-updated'));
  return nextVal;
}

export function toggleChecklistItem(itemId: string): boolean {
  const current = loadProgress();
  const nextVal = !current.practiceChecklist[itemId];
  current.practiceChecklist[itemId] = nextVal;
  current.updatedAt = new Date().toISOString();
  saveProgress(current);
  window.dispatchEvent(new CustomEvent('sem3-progress-updated'));
  return nextVal;
}

export function clearProgress(): void {
  try {
    localStorage.removeItem(PROGRESS_KEY);
    window.dispatchEvent(new CustomEvent('sem3-progress-updated'));
  } catch {
    // ignore
  }
}

export function countCompletedWeeksForCourse(progress: LearningProgressState, courseSlug: string): number {
  const weeks = new Set<number>();
  for (const [k, done] of Object.entries(progress.completedModules)) {
    if (!done) continue;
    const match = k.match(new RegExp(`^${courseSlug}::w(\\d+)::`));
    if (match && match[1]) weeks.add(Number(match[1]));
  }
  return weeks.size;
}
