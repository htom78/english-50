// ============================================================
// lessons.ts — Course aggregator (both tracks combined)
// ============================================================

import type { Course } from './types.ts';
import { lessonsJrPart1 } from './lessons-jr-part1.ts';
import { lessonsJrPart2 } from './lessons-jr-part2.ts';
import { lessonsJrPart3 } from './lessons-jr-part3.ts';
import { lessonsJrPart4 } from './lessons-jr-part4.ts';
import { lessonsJrPart5 } from './lessons-jr-part5.ts';
import { lessonsJrPart6 } from './lessons-jr-part6.ts';
import { lessonsJrPart7 } from './lessons-jr-part7.ts';
import { lessonsSrPart1 } from './lessons-sr-part1.ts';
import { lessonsSrPart2 } from './lessons-sr-part2.ts';
import { lessonsSrPart3 } from './lessons-sr-part3.ts';
import { lessonsSrPart4 } from './lessons-sr-part4.ts';
import { lessonsSrPart5 } from './lessons-sr-part5.ts';
import { lessonsSrPart6 } from './lessons-sr-part6.ts';
import { lessonsSrPart7 } from './lessons-sr-part7.ts';

export const course: Course = {
  meta: {
    name: 'English 50 · Two Tracks',
    version: '1.0.0',
    tracks: ['jr', 'sr'],
    totalLessonsPerTrack: 50,
  },
  lessons: [
    ...lessonsJrPart1,
    ...lessonsJrPart2,
    ...lessonsJrPart3,
    ...lessonsJrPart4,
    ...lessonsJrPart5,
    ...lessonsJrPart6,
    ...lessonsJrPart7,
    ...lessonsSrPart1,
    ...lessonsSrPart2,
    ...lessonsSrPart3,
    ...lessonsSrPart4,
    ...lessonsSrPart5,
    ...lessonsSrPart6,
    ...lessonsSrPart7,
  ],
};
