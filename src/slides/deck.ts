import { PART1_SLIDES } from './part1ContextAndModel';
import { PART2_SLIDES } from './part2SymmetricMarket';
import { PART3_SLIDES } from './part3AsymmetriesAndSynthesis';
import { SlideDefinition } from './slideTypes';

export const ALL_SLIDES: SlideDefinition[] = [
  ...PART1_SLIDES,
  ...PART2_SLIDES,
  ...PART3_SLIDES,
];
