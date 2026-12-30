import { useState, useEffect, useCallback, useMemo } from 'react';
import { MasteryState, StudyProgress } from '../types';
import { SECTIONS } from '../data/sections';
import { DIAGRAMS } from '../data/diagrams';
import { ABBREVIATIONS } from '../data/abbreviations';
import { TRUE_FALSE_QUESTIONS } from '../data/trueFalse';
import { ESSAY_QUESTIONS } from '../data/essays';

const STORAGE_KEY = 'it251_exam_prep_v1';

export const createInitialProgress = (): StudyProgress => ({
  version: 1,
  theme: 'dark',
  showAllArabic: false,
  cramMode: false,
  sectionStatus: {},
  tfAnswers: {},
  abbrMastery: {},
  diagramQuizBest: {},
  essayDrafts: {},
  essayCheckedKeywords: {},
  essayStatus: {},
  checklistStatus: {},
  mistakesQueue: {
    tf: [],
    abbr: [],
    essays: [],
  },
});

function loadProgressFromStorage(): StudyProgress {
  const fallback = createInitialProgress();
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return fallback;
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return fallback;

    return {
      version: 1,
      theme: parsed.theme === 'light' ? 'light' : 'dark',
      showAllArabic: Boolean(parsed.showAllArabic),
      cramMode: Boolean(parsed.cramMode),
      sectionStatus:
        parsed.sectionStatus && typeof parsed.sectionStatus === 'object'
          ? parsed.sectionStatus
          : {},
      tfAnswers:
        parsed.tfAnswers && typeof parsed.tfAnswers === 'object'
          ? parsed.tfAnswers
          : {},
      abbrMastery:
        parsed.abbrMastery && typeof parsed.abbrMastery === 'object'
          ? parsed.abbrMastery
          : {},
      diagramQuizBest:
        parsed.diagramQuizBest && typeof parsed.diagramQuizBest === 'object'
          ? parsed.diagramQuizBest
          : {},
      essayDrafts:
        parsed.essayDrafts && typeof parsed.essayDrafts === 'object'
          ? parsed.essayDrafts
          : {},
      essayCheckedKeywords:
        parsed.essayCheckedKeywords && typeof parsed.essayCheckedKeywords === 'object'
          ? parsed.essayCheckedKeywords
          : {},
      essayStatus:
        parsed.essayStatus && typeof parsed.essayStatus === 'object'
          ? parsed.essayStatus
          : {},
      checklistStatus:
        parsed.checklistStatus && typeof parsed.checklistStatus === 'object'
          ? parsed.checklistStatus
          : {},
      mistakesQueue: {
        tf: Array.isArray(parsed.mistakesQueue?.tf) ? parsed.mistakesQueue.tf : [],
        abbr: Array.isArray(parsed.mistakesQueue?.abbr) ? parsed.mistakesQueue.abbr : [],
        essays: Array.isArray(parsed.mistakesQueue?.essays)
          ? parsed.mistakesQueue.essays
          : [],
      },
    };
  } catch {
    return fallback;
  }
}

export function useStudyProgress() {
  const [progress, setProgress] = useState<StudyProgress>(() => loadProgressFromStorage());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota or private mode failures safely
    }
  }, [progress]);

  useEffect(() => {
    const root = document.documentElement;
    if (progress.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.theme]);

  const toggleTheme = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const toggleShowAllArabic = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      showAllArabic: !prev.showAllArabic,
    }));
  }, []);

  const toggleCramMode = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      cramMode: !prev.cramMode,
    }));
  }, []);

  const setSectionMastery = useCallback((sectionId: string, state: MasteryState) => {
    setProgress((prev) => ({
      ...prev,
      sectionStatus: {
        ...prev.sectionStatus,
        [sectionId]: state,
      },
    }));
  }, []);

  const recordTfAnswer = useCallback(
    (questionId: number, chosen: boolean, isCorrect: boolean, needsFixChallenge: boolean) => {
      setProgress((prev) => {
        const nextQueue = new Set(prev.mistakesQueue.tf);
        if (!isCorrect) {
          nextQueue.add(questionId);
        } else if (!needsFixChallenge) {
          nextQueue.delete(questionId);
        }
        return {
          ...prev,
          tfAnswers: {
            ...prev.tfAnswers,
            [questionId]: {
              chosen,
              isCorrect,
              fixSolved: needsFixChallenge ? false : true,
            },
          },
          mistakesQueue: {
            ...prev.mistakesQueue,
            tf: Array.from(nextQueue),
          },
        };
      });
    },
    []
  );

  const markTfFixSolved = useCallback((questionId: number, removeFromMistakes: boolean) => {
    setProgress((prev) => {
      const existing = prev.tfAnswers[questionId];
      if (!existing) return prev;
      const nextQueue = new Set(prev.mistakesQueue.tf);
      if (removeFromMistakes && existing.isCorrect) {
        nextQueue.delete(questionId);
      }
      return {
        ...prev,
        tfAnswers: {
          ...prev.tfAnswers,
          [questionId]: {
            ...existing,
            fixSolved: true,
          },
        },
        mistakesQueue: {
          ...prev.mistakesQueue,
          tf: Array.from(nextQueue),
        },
      };
    });
  }, []);

  const addTfToMistakes = useCallback((questionId: number) => {
    setProgress((prev) => {
      const nextQueue = new Set(prev.mistakesQueue.tf);
      nextQueue.add(questionId);
      return {
        ...prev,
        mistakesQueue: {
          ...prev.mistakesQueue,
          tf: Array.from(nextQueue),
        },
      };
    });
  }, []);

  const recordAbbrAttempt = useCallback((abbr: string, isCorrect: boolean) => {
    setProgress((prev) => {
      const nextQueue = new Set(prev.mistakesQueue.abbr);
      if (isCorrect) {
        nextQueue.delete(abbr);
      } else {
        nextQueue.add(abbr);
      }
      return {
        ...prev,
        abbrMastery: {
          ...prev.abbrMastery,
          [abbr]: isCorrect ? 'known' : 'missed',
        },
        mistakesQueue: {
          ...prev.mistakesQueue,
          abbr: Array.from(nextQueue),
        },
      };
    });
  }, []);

  const recordDiagramScore = useCallback((diagramId: string, score: number, total: number) => {
    setProgress((prev) => {
      const existing = prev.diagramQuizBest[diagramId];
      const bestScore = existing ? Math.max(existing.score, score) : score;
      return {
        ...prev,
        diagramQuizBest: {
          ...prev.diagramQuizBest,
          [diagramId]: { score: bestScore, total },
        },
      };
    });
  }, []);

  const updateEssayDraft = useCallback((essayId: string, text: string) => {
    setProgress((prev) => ({
      ...prev,
      essayDrafts: {
        ...prev.essayDrafts,
        [essayId]: text,
      },
    }));
  }, []);

  const toggleEssayKeyword = useCallback((essayId: string, keyword: string) => {
    setProgress((prev) => {
      const current = new Set(prev.essayCheckedKeywords[essayId] || []);
      if (current.has(keyword)) {
        current.delete(keyword);
      } else {
        current.add(keyword);
      }
      return {
        ...prev,
        essayCheckedKeywords: {
          ...prev.essayCheckedKeywords,
          [essayId]: Array.from(current),
        },
      };
    });
  }, []);

  const setEssayMastery = useCallback((essayId: string, state: MasteryState) => {
    setProgress((prev) => {
      const nextQueue = new Set(prev.mistakesQueue.essays);
      if (state === 'review') {
        nextQueue.add(essayId);
      } else if (state === 'done') {
        nextQueue.delete(essayId);
      }
      return {
        ...prev,
        essayStatus: {
          ...prev.essayStatus,
          [essayId]: state,
        },
        mistakesQueue: {
          ...prev.mistakesQueue,
          essays: Array.from(nextQueue),
        },
      };
    });
  }, []);

  const setChecklistMastery = useCallback((itemId: number, state: MasteryState) => {
    setProgress((prev) => ({
      ...prev,
      checklistStatus: {
        ...prev.checklistStatus,
        [itemId]: state,
      },
    }));
  }, []);

  const removeMistakeItem = useCallback(
    (category: 'tf' | 'abbr' | 'essays', id: number | string) => {
      setProgress((prev) => {
        if (category === 'tf') {
          return {
            ...prev,
            mistakesQueue: {
              ...prev.mistakesQueue,
              tf: prev.mistakesQueue.tf.filter((x) => x !== id),
            },
          };
        }
        if (category === 'abbr') {
          return {
            ...prev,
            mistakesQueue: {
              ...prev.mistakesQueue,
              abbr: prev.mistakesQueue.abbr.filter((x) => x !== id),
            },
          };
        }
        return {
          ...prev,
          mistakesQueue: {
            ...prev.mistakesQueue,
            essays: prev.mistakesQueue.essays.filter((x) => x !== id),
          },
        };
      });
    },
    []
  );

  const resetProgress = useCallback(() => {
    setProgress((prev) => ({
      ...createInitialProgress(),
      theme: prev.theme,
    }));
  }, []);

  const totalMistakesCount = useMemo(() => {
    return (
      progress.mistakesQueue.tf.length +
      progress.mistakesQueue.abbr.length +
      progress.mistakesQueue.essays.length
    );
  }, [progress.mistakesQueue]);

  const overallStats = useMemo(() => {
    const sectionsDone = SECTIONS.filter((s) => progress.sectionStatus[s.id] === 'done').length;
    const diagramsDone = DIAGRAMS.filter((d) => {
      const b = progress.diagramQuizBest[d.id];
      return b && b.total > 0 && b.score === b.total;
    }).length;
    const tfDone = TRUE_FALSE_QUESTIONS.filter(
      (q) => progress.tfAnswers[q.id]?.isCorrect
    ).length;
    const abbrDone = ABBREVIATIONS.filter(
      (a) => progress.abbrMastery[a.abbr] === 'known'
    ).length;
    const essaysDone = ESSAY_QUESTIONS.filter(
      (e) => progress.essayStatus[e.id] === 'done'
    ).length;

    const totalItems =
      SECTIONS.length +
      DIAGRAMS.length +
      TRUE_FALSE_QUESTIONS.length +
      ABBREVIATIONS.length +
      ESSAY_QUESTIONS.length;
    const completedItems =
      sectionsDone + diagramsDone + tfDone + abbrDone + essaysDone;

    const percent = Math.round((completedItems / totalItems) * 100);

    return {
      sectionsDone,
      diagramsDone,
      tfDone,
      abbrDone,
      essaysDone,
      completedItems,
      totalItems,
      percent,
    };
  }, [progress]);

  return {
    progress,
    toggleTheme,
    toggleShowAllArabic,
    toggleCramMode,
    setSectionMastery,
    recordTfAnswer,
    markTfFixSolved,
    addTfToMistakes,
    recordAbbrAttempt,
    recordDiagramScore,
    updateEssayDraft,
    toggleEssayKeyword,
    setEssayMastery,
    setChecklistMastery,
    removeMistakeItem,
    resetProgress,
    totalMistakesCount,
    overallStats,
  };
}
