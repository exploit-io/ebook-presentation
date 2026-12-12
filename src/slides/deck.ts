import { getPart1Slides } from './part1ContextAndModel';
import { getPart2Slides } from './part2SymmetricMarket';
import { getPart3Slides } from './part3AsymmetriesAndSynthesis';
import { SlideDefinition } from './slideTypes';
import type { Lang } from '../context/LanguageContext';

export function getAllSlides(lang: Lang): SlideDefinition[] {
  return [...getPart1Slides(lang), ...getPart2Slides(lang), ...getPart3Slides(lang)];
}

export const ALL_SLIDES: SlideDefinition[] = getAllSlides('en');
