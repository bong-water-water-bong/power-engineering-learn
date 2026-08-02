'use client';

import { useState, useCallback, useEffect } from 'react';
import { UserProgress } from '@/lib/types';

const STORAGE_KEY = 'pe-progress';

const defaultProgress: UserProgress = {
  completedChapters: {},
  quizScores: {},
  lastVisited: null,
  streak: 0,
  totalStudyMinutes: 0,
};

function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return defaultProgress;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? { ...defaultProgress, ...JSON.parse(stored) } : defaultProgress;
  } catch {
    return defaultProgress;
  }
}

function saveProgress(p: UserProgress) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(defaultProgress);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const markComplete = useCallback((slug: string) => {
    setProgress(prev => {
      const next = { ...prev, completedChapters: { ...prev.completedChapters, [slug]: true } };
      saveProgress(next);
      return next;
    });
  }, []);

  const saveQuizScore = useCallback((slug: string, score: number) => {
    setProgress(prev => {
      const next = { ...prev, quizScores: { ...prev.quizScores, [slug]: score } };
      if (score >= 70) next.completedChapters[slug] = true;
      saveProgress(next);
      return next;
    });
  }, []);

  const setLastVisited = useCallback((slug: string) => {
    setProgress(prev => {
      const next = { ...prev, lastVisited: slug };
      saveProgress(next);
      return next;
    });
  }, []);

  const addStudyTime = useCallback((minutes: number) => {
    setProgress(prev => {
      const next = { ...prev, totalStudyMinutes: prev.totalStudyMinutes + minutes };
      saveProgress(next);
      return next;
    });
  }, []);

  const getModuleProgress = useCallback((moduleId: string, totalChapters: number) => {
    const completed = Object.entries(progress.completedChapters)
      .filter(([slug, done]) => done && slug.startsWith(moduleId))
      .length;
    return Math.round((completed / totalChapters) * 100);
  }, [progress.completedChapters]);

  const reset = useCallback(() => {
    setProgress(defaultProgress);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return {
    progress,
    markComplete,
    saveQuizScore,
    setLastVisited,
    addStudyTime,
    getModuleProgress,
    reset,
  };
}
