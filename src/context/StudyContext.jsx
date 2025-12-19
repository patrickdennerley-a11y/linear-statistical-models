import React, { createContext, useContext, useMemo, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useSpacedRepetition } from '../hooks/useSpacedRepetition';
import { curriculum, getAllDrills, isModuleUnlocked } from '../data/curriculum';

const StudyContext = createContext(null);

export function StudyProvider({ children }) {
  // User's progress data
  const [userProgress, setUserProgress] = useLocalStorage('lsm-user-progress', {
    completedDrills: [],
    feynmanNotes: {},
    lastStudyDate: null,
    studyStreak: 0,
    totalStudyTime: 0
  });

  // Spaced repetition hook
  const spacedRep = useSpacedRepetition();

  // Current study session state
  const [currentModule, setCurrentModule] = useLocalStorage('lsm-current-module', null);
  const [showDailyBriefing, setShowDailyBriefing] = useLocalStorage('lsm-show-briefing', true);

  // Get mastery levels for all modules
  const masteryLevels = useMemo(() => {
    const levels = {};
    curriculum.forEach(module => {
      const drillIds = module.drills.map(d => d.id);
      levels[module.id] = spacedRep.getModuleMastery(drillIds);
    });
    return levels;
  }, [spacedRep]);

  // Get unlocked modules
  const unlockedModules = useMemo(() => {
    return curriculum.filter(module =>
      isModuleUnlocked(module.id, masteryLevels)
    );
  }, [masteryLevels]);

  // Mark drill as completed
  const completeDrill = useCallback((drillId) => {
    setUserProgress(prev => ({
      ...prev,
      completedDrills: prev.completedDrills.includes(drillId)
        ? prev.completedDrills
        : [...prev.completedDrills, drillId]
    }));
  }, [setUserProgress]);

  // Save Feynman note
  const saveFeynmanNote = useCallback((moduleId, note) => {
    setUserProgress(prev => ({
      ...prev,
      feynmanNotes: {
        ...prev.feynmanNotes,
        [moduleId]: {
          content: note,
          timestamp: Date.now()
        }
      }
    }));
  }, [setUserProgress]);

  // Update study streak
  const updateStudyStreak = useCallback(() => {
    const today = new Date().toDateString();
    const lastStudy = userProgress.lastStudyDate;

    setUserProgress(prev => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);

      let newStreak = prev.studyStreak;
      if (lastStudy === today) {
        // Already studied today
        return prev;
      } else if (lastStudy === yesterday.toDateString()) {
        // Studied yesterday, increment streak
        newStreak = prev.studyStreak + 1;
      } else if (lastStudy !== today) {
        // Streak broken
        newStreak = 1;
      }

      return {
        ...prev,
        lastStudyDate: today,
        studyStreak: newStreak
      };
    });
  }, [userProgress.lastStudyDate, setUserProgress]);

  // Get cards likely to be forgotten (for daily briefing)
  const cardsToReview = useMemo(() => {
    const allDrillIds = getAllDrills().map(d => d.id);
    return spacedRep.getCardsLikelyToForget(allDrillIds, 5);
  }, [spacedRep]);

  // Get due cards for today
  const dueCards = useMemo(() => {
    const allDrillIds = getAllDrills().map(d => d.id);
    return spacedRep.getDueCards(allDrillIds);
  }, [spacedRep]);

  // Get overall statistics
  const overallStats = useMemo(() => {
    const allModules = curriculum.length;
    const masteredModules = Object.values(masteryLevels).filter(m => m >= 80).length;
    const averageMastery = Object.values(masteryLevels).reduce((a, b) => a + b, 0) / allModules;

    return {
      totalModules: allModules,
      masteredModules,
      averageMastery: Math.round(averageMastery),
      completedDrills: userProgress.completedDrills.length,
      totalDrills: getAllDrills().length,
      studyStreak: userProgress.studyStreak,
      dueToday: dueCards.length,
      ...spacedRep.stats
    };
  }, [masteryLevels, userProgress, dueCards, spacedRep.stats]);

  // Reset all progress
  const resetAllProgress = useCallback(() => {
    setUserProgress({
      completedDrills: [],
      feynmanNotes: {},
      lastStudyDate: null,
      studyStreak: 0,
      totalStudyTime: 0
    });
    spacedRep.resetProgress();
    setCurrentModule(null);
  }, [setUserProgress, spacedRep, setCurrentModule]);

  // Dismiss daily briefing
  const dismissDailyBriefing = useCallback(() => {
    setShowDailyBriefing(false);
    // Show again tomorrow
    setTimeout(() => setShowDailyBriefing(true), 24 * 60 * 60 * 1000);
  }, [setShowDailyBriefing]);

  const value = {
    // Curriculum data
    curriculum,
    getAllDrills,

    // User progress
    userProgress,
    masteryLevels,
    unlockedModules,

    // Actions
    completeDrill,
    saveFeynmanNote,
    updateStudyStreak,
    resetAllProgress,

    // Current session
    currentModule,
    setCurrentModule,

    // Daily briefing
    showDailyBriefing,
    dismissDailyBriefing,
    cardsToReview,
    dueCards,

    // Spaced repetition
    recordReview: spacedRep.recordReview,
    getCardMastery: spacedRep.getCardMastery,
    getModuleMastery: spacedRep.getModuleMastery,
    getCardState: spacedRep.getCardState,
    QUALITY: spacedRep.QUALITY,

    // Statistics
    overallStats
  };

  return (
    <StudyContext.Provider value={value}>
      {children}
    </StudyContext.Provider>
  );
}

export function useStudy() {
  const context = useContext(StudyContext);
  if (!context) {
    throw new Error('useStudy must be used within a StudyProvider');
  }
  return context;
}

export default StudyContext;
