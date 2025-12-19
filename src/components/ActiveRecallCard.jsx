import React, { useState, useEffect, useCallback } from 'react';
import { BlockMath, InlineMath } from 'react-katex';
import {
  RotateCcw,
  ThumbsDown,
  ThumbsUp,
  Zap,
  Star,
  Clock,
  Brain,
  ChevronLeft,
  ChevronRight,
  Shuffle
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';

/**
 * Parse text for inline LaTeX (wrapped in $...$)
 */
function parseInlineLatex(text) {
  if (!text) return null;

  const parts = text.split(/(\$[^$]+\$)/g);

  return parts.map((part, index) => {
    if (part.startsWith('$') && part.endsWith('$')) {
      const latex = part.slice(1, -1);
      return <InlineMath key={index} math={latex} />;
    }
    return <span key={index}>{part}</span>;
  });
}

/**
 * Difficulty indicator
 */
function DifficultyBadge({ level }) {
  const config = {
    1: { label: 'Easy', color: 'bg-green-500/20 text-green-400 border-green-500/30' },
    2: { label: 'Medium', color: 'bg-amber-500/20 text-amber-400 border-amber-500/30' },
    3: { label: 'Hard', color: 'bg-red-500/20 text-red-400 border-red-500/30' }
  };

  const { label, color } = config[level] || config[1];

  return (
    <span className={`px-2 py-0.5 text-xs font-medium rounded border ${color}`}>
      {label}
    </span>
  );
}

/**
 * Rating button component
 */
function RatingButton({ icon: Icon, label, color, onClick, shortcut }) {
  return (
    <button
      onClick={onClick}
      className={`
        flex-1 flex flex-col items-center gap-1 p-3 rounded-lg
        transition-all duration-200 hover:scale-105
        ${color}
      `}
    >
      <Icon className="w-5 h-5" />
      <span className="text-xs font-medium">{label}</span>
      <span className="text-[10px] opacity-50">[{shortcut}]</span>
    </button>
  );
}

/**
 * ActiveRecallCard - Flashcard component with SM-2 spaced repetition
 */
export function ActiveRecallCard({ drills, moduleTitle }) {
  const {
    recordReview,
    getCardMastery,
    getCardState,
    completeDrill,
    updateStudyStreak,
    QUALITY
  } = useStudy();

  // State
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [shuffledDrills, setShuffledDrills] = useState([]);
  const [sessionStats, setSessionStats] = useState({
    reviewed: 0,
    correct: 0,
    incorrect: 0
  });

  // Shuffle drills on mount or when drills change
  useEffect(() => {
    if (drills && drills.length > 0) {
      const shuffled = [...drills].sort(() => Math.random() - 0.5);
      setShuffledDrills(shuffled);
      setCurrentIndex(0);
      setIsFlipped(false);
    }
  }, [drills]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!isFlipped) {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          setIsFlipped(true);
        }
      } else {
        switch (e.key) {
          case '1':
            handleRating(QUALITY.AGAIN);
            break;
          case '2':
            handleRating(QUALITY.HARD);
            break;
          case '3':
            handleRating(QUALITY.GOOD);
            break;
          case '4':
            handleRating(QUALITY.EASY);
            break;
        }
      }

      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isFlipped, QUALITY]);

  const currentDrill = shuffledDrills[currentIndex];

  const handleRating = useCallback((quality) => {
    if (!currentDrill) return;

    recordReview(currentDrill.id, quality);
    completeDrill(currentDrill.id);
    updateStudyStreak();

    // Update session stats
    setSessionStats(prev => ({
      reviewed: prev.reviewed + 1,
      correct: quality >= QUALITY.GOOD ? prev.correct + 1 : prev.correct,
      incorrect: quality < QUALITY.GOOD ? prev.incorrect + 1 : prev.incorrect
    }));

    // Move to next card
    if (currentIndex < shuffledDrills.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setIsFlipped(false);
    }
  }, [currentDrill, currentIndex, shuffledDrills.length, recordReview, completeDrill, updateStudyStreak, QUALITY]);

  const handleNext = () => {
    if (currentIndex < shuffledDrills.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setIsFlipped(false);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setIsFlipped(false);
    }
  };

  const handleShuffle = () => {
    const shuffled = [...shuffledDrills].sort(() => Math.random() - 0.5);
    setShuffledDrills(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  if (!drills || drills.length === 0) {
    return (
      <div className="card text-center py-12">
        <Brain className="w-12 h-12 text-gray-500 mx-auto mb-4" />
        <p className="text-gray-400">No drills available for this selection</p>
      </div>
    );
  }

  if (!currentDrill) {
    return (
      <div className="card text-center py-12">
        <Star className="w-12 h-12 text-amber-500 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-white mb-2">Session Complete!</h3>
        <p className="text-gray-400 mb-4">
          You reviewed {sessionStats.reviewed} cards.
          {sessionStats.correct > 0 && ` ${sessionStats.correct} correct.`}
        </p>
        <button
          onClick={() => {
            handleShuffle();
            setSessionStats({ reviewed: 0, correct: 0, incorrect: 0 });
          }}
          className="btn-primary"
        >
          Start New Session
        </button>
      </div>
    );
  }

  const cardState = getCardState(currentDrill.id);
  const mastery = getCardMastery(currentDrill.id);

  return (
    <div className="space-y-6">
      {/* Header with progress */}
      <div className="bg-surface rounded-xl p-4 border border-surface-light">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="font-semibold text-white">{moduleTitle || 'Practice Session'}</h3>
            <p className="text-sm text-gray-400">
              Card {currentIndex + 1} of {shuffledDrills.length}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <DifficultyBadge level={currentDrill.difficulty} />
            <button
              onClick={handleShuffle}
              className="p-2 hover:bg-surface-light rounded-lg transition-colors"
              title="Shuffle cards"
            >
              <Shuffle className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-1.5 bg-surface-light rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / shuffledDrills.length) * 100}%` }}
          />
        </div>

        {/* Session stats */}
        <div className="flex items-center gap-4 mt-3 text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {cardState?.interval ? `${cardState.interval}d interval` : 'New card'}
          </span>
          <span className="text-green-400">{sessionStats.correct} correct</span>
          <span className="text-red-400">{sessionStats.incorrect} incorrect</span>
        </div>
      </div>

      {/* Flashcard */}
      <div
        className={`flashcard min-h-[300px] md:min-h-[400px] ${isFlipped ? 'flashcard-flipped' : ''}`}
        onClick={() => !isFlipped && setIsFlipped(true)}
      >
        <div className="flashcard-inner">
          {/* Front (Question) */}
          <div className="flashcard-front border border-surface-light">
            <div className="flex-1 flex flex-col justify-center items-center text-center p-4">
              <span className="text-xs text-primary uppercase tracking-wider mb-4">
                {currentDrill.type}
              </span>
              <div className="text-lg md:text-xl text-white leading-relaxed">
                {parseInlineLatex(currentDrill.question)}
              </div>
            </div>
            <div className="text-center text-sm text-gray-500 pt-4 border-t border-surface-light">
              Click or press Space to reveal answer
            </div>
          </div>

          {/* Back (Answer) */}
          <div className="flashcard-back border border-primary/30">
            <div className="flex-1 overflow-y-auto">
              <span className="text-xs text-secondary uppercase tracking-wider mb-4 block">
                Answer
              </span>
              <div className="text-gray-200 leading-relaxed">
                {parseInlineLatex(currentDrill.answer)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Rating buttons (shown when flipped) */}
      {isFlipped && (
        <div className="animate-slide-up">
          <p className="text-center text-sm text-gray-400 mb-3">
            How well did you recall this?
          </p>
          <div className="grid grid-cols-4 gap-2">
            <RatingButton
              icon={RotateCcw}
              label="Again"
              shortcut="1"
              color="bg-red-900/30 hover:bg-red-900/50 text-red-400 border border-red-700/30"
              onClick={() => handleRating(QUALITY.AGAIN)}
            />
            <RatingButton
              icon={ThumbsDown}
              label="Hard"
              shortcut="2"
              color="bg-orange-900/30 hover:bg-orange-900/50 text-orange-400 border border-orange-700/30"
              onClick={() => handleRating(QUALITY.HARD)}
            />
            <RatingButton
              icon={ThumbsUp}
              label="Good"
              shortcut="3"
              color="bg-green-900/30 hover:bg-green-900/50 text-green-400 border border-green-700/30"
              onClick={() => handleRating(QUALITY.GOOD)}
            />
            <RatingButton
              icon={Zap}
              label="Easy"
              shortcut="4"
              color="bg-blue-900/30 hover:bg-blue-900/50 text-blue-400 border border-blue-700/30"
              onClick={() => handleRating(QUALITY.EASY)}
            />
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="btn-ghost flex items-center gap-1"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </button>

        <div className="flex items-center gap-2">
          {shuffledDrills.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setCurrentIndex(idx);
                setIsFlipped(false);
              }}
              className={`w-2 h-2 rounded-full transition-all ${
                idx === currentIndex ? 'bg-primary w-4' : 'bg-surface-light hover:bg-gray-500'
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          disabled={currentIndex === shuffledDrills.length - 1}
          className="btn-ghost flex items-center gap-1"
        >
          Next
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default ActiveRecallCard;
