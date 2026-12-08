

export const QUESTION_TYPES = {
  kanji_to_kana:   { promptField: "word",    answerField: "reading" },
  kana_to_kanji:   { promptField: "reading", answerField: "word" },
  jp_to_meaning:   { promptField: "word",    answerField: "meaning" },
  meaning_to_jp:   { promptField: "meaning", answerField: "word" },
};

export function getEnabledTypes(questionSettings) {
  return Object.keys(QUESTION_TYPES).filter((key) => questionSettings?.[key]);
}