import { useCallback, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';

/**
 * SM-2 Algorithm Implementation for Spaced Repetition
 *
 * Each card has:
 * - easeFactor: starts at 2.5, min 1.3
 * - interval: days until next review
 * - repetitions: number of successful recalls
 * - nextReview: timestamp of next review
 * - lastReview: timestamp of last review
 */

const INITIAL_EASE_FACTOR = 2.5;
const MIN_EASE_FACTOR = 1.3;

// Quality ratings
export const QUALITY = {
  AGAIN: 0,  // Complete blackout, wrong answer
  HARD: 1,   // Correct but with difficulty
  GOOD: 2,   // Correct with some hesitation
  EASY: 3    // Perfect recall
};

/**
 * Calculate next review date based on SM-2 algorithm
 */
function calculateNextReview(cardData, quality) {
  const { easeFactor = INITIAL_EASE_FACTOR, interval = 0, repetitions = 0 } = cardData;

  let newEaseFactor = easeFactor;
  let newInterval;
  let newRepetitions;

  if (quality < 1) {
    // Failed recall - reset
    newRepetitions = 0;
    newInterval = 1;
  } else {
    // Successful recall
    newRepetitions = repetitions + 1;

    if (newRepetitions === 1) {
      newInterval = 1;
    } else if (newRepetitions === 2) {
      newInterval = 6;
    } else {
      newInterval = Math.round(interval * easeFactor);
    }

    // Adjust ease factor based on quality
    // Modified SM-2 formula for our 4-point scale
    const qualityAdjustment = {
      [QUALITY.HARD]: -0.15,
      [QUALITY.GOOD]: 0,
      [QUALITY.EASY]: 0.15
    };

    newEaseFactor = Math.max(
      MIN_EASE_FACTOR,
      easeFactor + qualityAdjustment[quality]
    );
  }

  const now = Date.now();
  const nextReviewDate = now + (newInterval * 24 * 60 * 60 * 1000);

  return {
    easeFactor: newEaseFactor,
    interval: newInterval,
    repetitions: newRepetitions,
    nextReview: nextReviewDate,
    lastReview: now
  };
}

/**
 * Custom hook for spaced repetition system
 */
export function useSpacedRepetition() {
  const [cardStates, setCardStates] = useLocalStorage('lsm-card-states', {});

  /**
   * Record a review for a card
   */
  const recordReview = useCallback((cardId, quality) => {
    setCardStates(prev => {
      const currentState = prev[cardId] || {};
      const newState = calculateNextReview(currentState, quality);

      return {
        ...prev,
        [cardId]: {
          ...newState,
          reviewCount: (currentState.reviewCount || 0) + 1
        }
      };
    });
  }, [setCardStates]);

  /**
   * Get cards due for review (nextReview <= now)
   */
  const getDueCards = useCallback((allCardIds) => {
    const now = Date.now();

    return allCardIds.filter(cardId => {
      const state = cardStates[cardId];
      if (!state) return true; // New cards are due
      return state.nextReview <= now;
    });
  }, [cardStates]);

  /**
   * Get cards that will be forgotten soon (next 24 hours)
   */
  const getCardsLikelyToForget = useCallback((allCardIds, limit = 3) => {
    const now = Date.now();
    const tomorrow = now + (24 * 60 * 60 * 1000);

    const cardsWithDates = allCardIds
      .map(cardId => ({
        cardId,
        state: cardStates[cardId]
      }))
      .filter(({ state }) => {
        // Include cards due now or in next 24 hours
        if (!state) return true;
        return state.nextReview <= tomorrow;
      })
      .sort((a, b) => {
        // Sort by next review date (soonest first)
        const aDate = a.state?.nextReview || 0;
        const bDate = b.state?.nextReview || 0;
        return aDate - bDate;
      });

    return cardsWithDates.slice(0, limit).map(c => c.cardId);
  }, [cardStates]);

  /**
   * Get mastery level for a card (0-100)
   */
  const getCardMastery = useCallback((cardId) => {
    const state = cardStates[cardId];
    if (!state) return 0;

    // Mastery based on interval and ease factor
    // Longer intervals = more mastery
    const intervalScore = Math.min(state.interval / 30, 1) * 50; // Max 50 from interval
    const easeScore = ((state.easeFactor - MIN_EASE_FACTOR) / (INITIAL_EASE_FACTOR - MIN_EASE_FACTOR)) * 30; // Max 30 from ease
    const repScore = Math.min(state.repetitions / 5, 1) * 20; // Max 20 from repetitions

    return Math.round(intervalScore + easeScore + repScore);
  }, [cardStates]);

  /**
   * Get overall mastery for a module (average of its cards)
   */
  const getModuleMastery = useCallback((drillIds) => {
    if (!drillIds || drillIds.length === 0) return 0;

    const totalMastery = drillIds.reduce((sum, id) => sum + getCardMastery(id), 0);
    return Math.round(totalMastery / drillIds.length);
  }, [getCardMastery]);

  /**
   * Get card state
   */
  const getCardState = useCallback((cardId) => {
    return cardStates[cardId] || null;
  }, [cardStates]);

  /**
   * Get review statistics
   */
  const stats = useMemo(() => {
    const states = Object.values(cardStates);
    const now = Date.now();

    return {
      totalCards: states.length,
      totalReviews: states.reduce((sum, s) => sum + (s.reviewCount || 0), 0),
      dueNow: states.filter(s => s.nextReview <= now).length,
      mastered: states.filter(s => s.interval >= 21).length, // 3+ weeks interval
      avgEaseFactor: states.length > 0
        ? states.reduce((sum, s) => sum + s.easeFactor, 0) / states.length
        : INITIAL_EASE_FACTOR
    };
  }, [cardStates]);

  /**
   * Reset all progress
   */
  const resetProgress = useCallback(() => {
    setCardStates({});
  }, [setCardStates]);

  return {
    recordReview,
    getDueCards,
    getCardsLikelyToForget,
    getCardMastery,
    getModuleMastery,
    getCardState,
    stats,
    resetProgress,
    QUALITY
  };
}

export default useSpacedRepetition;
