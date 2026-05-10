// ============================================================
// types.ts
// English 50 Lessons — Two-track curriculum (jr / sr)
// ============================================================

/** Two parallel learner tracks living in the same product. */
export type Track = 'jr' | 'sr';

/** CEFR alignment used by the content for grading. */
export type CefrLevel = 'pre-A1' | 'A1' | 'A2' | 'B1' | 'B2';

/** Part-of-speech tag — keep small + practical. */
export type PartOfSpeech =
  | 'noun'
  | 'verb'
  | 'adjective'
  | 'adverb'
  | 'pronoun'
  | 'preposition'
  | 'conjunction'
  | 'determiner'
  | 'interjection'
  | 'phrase';

/**
 * Phonics breakdown — used by the jr (younger) track to show
 * letter-by-letter pronunciation. e.g. "cat" → [
 *   { letters: 'c', sound: '/k/' },
 *   { letters: 'a', sound: '/æ/' },
 *   { letters: 't', sound: '/t/' },
 * ]
 *
 * For digraphs (sh, ch, th, etc.) `letters` may span more than one char.
 */
export interface Phoneme {
  letters: string;
  sound: string;
}

/** A single sentence in three layers. */
export interface Sentence {
  /** Plain English text — what TTS reads, what gets word-segmented for karaoke. */
  en: string;
  /**
   * Optional whole-sentence IPA for the sr (older) track. Roughly aligned
   * to whitespace-separated words but not strictly phoneme-locked.
   */
  ipa?: string;
  /**
   * Optional phonics hint for jr — usually a key word's breakdown shown
   * inline. Not a full sentence-level phonics; that lives on the word.
   */
  phonicsHint?: string;
  /** Chinese translation. */
  cn: string;
}

/** Article ("main" passage / "companion" reading). */
export interface Article {
  kind: 'main' | 'companion';
  title: { en: string; cn: string };
  sentences: Sentence[];
}

/** A turn of dialogue. */
export interface DialogueLine extends Sentence {
  speaker: string;
}

export interface Dialogue {
  scene: { en: string; cn: string };
  lines: DialogueLine[];
}

/** Comprehension Q & A. */
export interface Question {
  q: Sentence;
  a: Sentence;
  /** Optional Chinese hint for the learner. */
  hint?: string;
}

/** A vocabulary entry. */
export interface VocabItem {
  /** Canonical English form ("cat", "go to school"). */
  text: string;
  /** Phonics breakdown for jr-track display. */
  phonics?: Phoneme[];
  /** IPA transcription (RP or GA). */
  ipa?: string;
  /**
   * Syllable split. Used for the syllable-tap practice mode and for
   * karaoke advancement on multi-syllable words.
   */
  syllables?: string[];
  pos: PartOfSpeech;
  /** Chinese gloss. */
  meaning: string;
  /** CEFR level of this word. */
  cefr?: CefrLevel;
  /** Optional example sentence in English. */
  example?: string;
}

/** A grammar point taught in this lesson. */
export interface GrammarPoint {
  /** The pattern, e.g. "S + be + adjective", "If + past, would + V". */
  pattern: string;
  /** Chinese name of the pattern. */
  name: string;
  /** Chinese explanation, including contrast with neighbouring patterns. */
  explain: string;
  examples: { en: string; cn: string }[];
}

/** A single lesson. */
export interface Lesson {
  /** Lesson id within its track (1-50). */
  id: number;
  track: Track;
  cefr: CefrLevel;
  title: {
    en: string;
    cn: string;
    /** URL slug, e.g. "my-day". */
    slug: string;
  };
  goals: string[];                 // 中文 2-3 条
  articles: Article[];             // [main, companion]
  dialogue: Dialogue;
  questions: Question[];           // 3-5
  vocabulary: VocabItem[];
  grammar: GrammarPoint[];
}

/** The whole course (both tracks). */
export interface Course {
  meta: {
    name: string;
    version: string;
    tracks: Track[];
    totalLessonsPerTrack: number;
  };
  lessons: Lesson[];
}
