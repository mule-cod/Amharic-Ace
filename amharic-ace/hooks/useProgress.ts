import { useState, useEffect, useCallback } from 'react';
import { Progress } from '../types';

const PROGRESS_KEY = 'amharicAceProgress';

const loadProgress = (): Progress => {
  try {
    const item = window.localStorage.getItem(PROGRESS_KEY);
    if (item) {
      const parsed = JSON.parse(item);
      // FIX: Safely handle old data structures from localStorage that may not have highestQuizScore.
      if (parsed && Array.isArray(parsed.learnedVocabulary)) {
        return { 
          ...parsed,
          highestQuizScore: parsed.highestQuizScore ?? 0
        };
      }
    }
  } catch (error) {
    console.error("Error reading progress from localStorage", error);
  }
  return { learnedVocabulary: [], highestQuizScore: 0 };
};

export const useProgress = () => {
  const [progress, setProgress] = useState<Progress>({ learnedVocabulary: [], highestQuizScore: 0 });

  // Load progress from localStorage on initial mount
  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  // Persist progress to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch (error) {
      console.error("Failed to save progress to localStorage", error);
    }
  }, [progress]);

  const markWordAsLearned = useCallback((wordAmharic: string) => {
    setProgress(prevProgress => {
      if (prevProgress.learnedVocabulary.includes(wordAmharic)) {
        return prevProgress;
      }
      return {
        ...prevProgress,
        learnedVocabulary: [...prevProgress.learnedVocabulary, wordAmharic],
      };
    });
  }, []);

  const updateQuizScore = useCallback((newScore: number) => {
    setProgress(prevProgress => {
      // FIX: Use nullish coalescing for safety with old data that may not have highestQuizScore.
      if (newScore > (prevProgress.highestQuizScore ?? 0)) {
        return {
          ...prevProgress,
          highestQuizScore: newScore,
        };
      }
      return prevProgress;
    });
  }, []);

  return { progress, markWordAsLearned, updateQuizScore };
};
