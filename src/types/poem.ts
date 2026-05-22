export type PoemMood =
  | "love"
  | "longing"
  | "hope"
  | "sorrow"
  | "joy"
  | "nature"
  | "philosophy";

export interface Poem {
  id: string;
  title: string;
  titleHi?: string;
  content: string;
  contentHi?: string;
  mood: PoemMood;
  author: string;
  createdAt: string;
  featured?: boolean;
}

export const MOOD_LABELS: Record<PoemMood, { en: string; mr: string }> = {
  love: { en: "Love", mr: "प्रेम" },
  longing: { en: "Longing", mr: "तडप" },
  hope: { en: "Hope", mr: "आशा" },
  sorrow: { en: "Sorrow", mr: "दुःख" },
  joy: { en: "Joy", mr: "आनंद" },
  nature: { en: "Nature", mr: "प्रकृति" },
  philosophy: { en: "Philosophy", mr: "तत्त्वज्ञान" },
};
