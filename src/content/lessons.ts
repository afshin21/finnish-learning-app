import { sheetLessons } from './lessons.generated';
import type { Lesson } from './types';

/**
 * All lesson content comes from the `lessons` tab of the Google Sheet.
 * Flow: sheet -> content/lessons.csv -> `npm run build:content` -> lessons.generated.ts.
 * Do not add lessons here: add rows to the sheet.
 * Every Finnish line and translation must be reviewed by a fluent speaker before wider testing.
 */
export const allLessons: Lesson[] = sheetLessons;

export const lessonById = (id: string) => allLessons.find((l) => l.id === id);
