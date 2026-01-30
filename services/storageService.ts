import { Word, StudyRecord } from '../types';
import { SEED_WORDS } from '../constants';

const KEY_WORDS = 'zenvocab_words';
const KEY_RECORDS = 'zenvocab_records';

// Initialize DB if empty
const initializeStorage = () => {
  const existingWords = localStorage.getItem(KEY_WORDS);
  if (!existingWords) {
    localStorage.setItem(KEY_WORDS, JSON.stringify(SEED_WORDS));
  }
  const existingRecords = localStorage.getItem(KEY_RECORDS);
  if (!existingRecords) {
    localStorage.setItem(KEY_RECORDS, JSON.stringify([]));
  }
};

// DAO: getDailyWords()
// Returns 10 unlearned words.
export const getDailyWords = (): Word[] => {
  initializeStorage();
  const allWords: Word[] = JSON.parse(localStorage.getItem(KEY_WORDS) || '[]');
  
  // Filter unlearned
  const unlearned = allWords.filter(w => !w.isLearned);
  
  // Shuffle randomly
  const shuffled = unlearned.sort(() => 0.5 - Math.random());
  
  // Return top 10 (or less if not enough)
  return shuffled.slice(0, 10);
};

// DAO: saveSession()
// Marks words as learned and saves a record.
export const saveSession = (passedWordIds: number[], score: number) => {
  const allWords: Word[] = JSON.parse(localStorage.getItem(KEY_WORDS) || '[]');
  
  // Update words
  const updatedWords = allWords.map(w => {
    if (passedWordIds.includes(w.id)) {
      return { ...w, isLearned: true };
    }
    return w;
  });
  
  localStorage.setItem(KEY_WORDS, JSON.stringify(updatedWords));
  
  // Create Record
  const newRecord: StudyRecord = {
    id: Date.now().toString(),
    date: Date.now(),
    score: score,
    isPassed: score >= 60
  };
  
  const records: StudyRecord[] = JSON.parse(localStorage.getItem(KEY_RECORDS) || '[]');
  records.push(newRecord);
  localStorage.setItem(KEY_RECORDS, JSON.stringify(records));
};

// Helper: Get History
export const getHistory = (): StudyRecord[] => {
  initializeStorage();
  return JSON.parse(localStorage.getItem(KEY_RECORDS) || '[]');
};

// Reset Progress (Debug util)
export const resetProgress = () => {
  localStorage.clear();
  initializeStorage();
};
