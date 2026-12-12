import React from 'react';
import type { Lang } from '../context/LanguageContext';

export type DeckSectionId = 'context' | 'model' | 'symmetric' | 'asymmetries' | 'takeaways';

export interface DeckSection {
  id: DeckSectionId;
  label: string;
  startSlide: number; // 0-based index
}

export const DECK_SECTIONS: DeckSection[] = [
  { id: 'context', label: 'Context', startSlide: 0 },
  { id: 'model', label: 'Model', startSlide: 3 },
  { id: 'symmetric', label: 'Symmetric', startSlide: 7 },
  { id: 'asymmetries', label: 'Asymmetries', startSlide: 14 },
  { id: 'takeaways', label: 'Takeaways', startSlide: 19 },
];

export const DECK_SECTIONS_FA: DeckSection[] = [
  { id: 'context', label: 'زمینه', startSlide: 0 },
  { id: 'model', label: 'مدل', startSlide: 3 },
  { id: 'symmetric', label: 'متقارن', startSlide: 7 },
  { id: 'asymmetries', label: 'عدم تقارن‌ها', startSlide: 14 },
  { id: 'takeaways', label: 'جمع‌بندی', startSlide: 19 },
];

export function getDeckSections(lang: Lang): DeckSection[] {
  return lang === 'fa' ? DECK_SECTIONS_FA : DECK_SECTIONS;
}

export interface SlideDefinition {
  id: string;
  number: number;
  section: DeckSectionId;
  sectionLabel: string;
  shortTitle: string;
  title: string;
  subtitle?: string;
  speakerNotes: string[];
  render: (goToSlide: (index: number) => void) => React.ReactNode;
}
