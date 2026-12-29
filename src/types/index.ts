export * from './course';
export * from './quiz';
export * from './progress';
export * from './i18n';
export * from './theme';

export interface SearchIndexItem {
  id: string;
  kind: 'course' | 'module' | 'quiz' | 'download';
  courseSlug: string;
  courseAcronym: string;
  weekNumber: number | null;
  moduleType?: 'teori' | 'praktikum';
  title: string;
  subtitle: string;
  keywords: string[];
  route: string;
}
