import React from 'react';
import { BlockMath } from 'react-katex';
import {
  X,
  Brain,
  Calendar,
  Target,
  Flame,
  ChevronRight,
  Clock,
  AlertTriangle
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { getModuleById } from '../data/curriculum';

/**
 * Get drill info with module context
 */
function getDrillWithContext(drillId, curriculum) {
  for (const module of curriculum) {
    const drill = module.drills.find(d => d.id === drillId);
    if (drill) {
      return {
        ...drill,
        moduleId: module.id,
        moduleTitle: module.title
      };
    }
  }
  return null;
}

/**
 * DailyBriefing - Modal showing concepts likely to be forgotten
 */
export function DailyBriefing({ isOpen, onClose, onStartReview }) {
  const {
    curriculum,
    cardsToReview,
    dueCards,
    overallStats,
    getCardState
  } = useStudy();

  if (!isOpen) return null;

  // Get drill details for cards to review
  const reviewDrills = cardsToReview
    .map(id => getDrillWithContext(id, curriculum))
    .filter(Boolean);

  // Calculate urgency
  const now = Date.now();
  const getUrgency = (drillId) => {
    const state = getCardState(drillId);
    if (!state) return 'new';
    const hoursUntilDue = (state.nextReview - now) / (1000 * 60 * 60);
    if (hoursUntilDue < 0) return 'overdue';
    if (hoursUntilDue < 6) return 'urgent';
    return 'upcoming';
  };

  const urgencyConfig = {
    overdue: { color: 'text-red-400', bg: 'bg-red-900/30', label: 'Overdue' },
    urgent: { color: 'text-amber-400', bg: 'bg-amber-900/30', label: 'Due Soon' },
    upcoming: { color: 'text-blue-400', bg: 'bg-blue-900/30', label: 'Coming Up' },
    new: { color: 'text-green-400', bg: 'bg-green-900/30', label: 'New' }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content max-w-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative p-6 border-b border-surface-light bg-gradient-to-br from-primary/20 to-secondary/20">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-surface-light rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>

          <div className="flex items-center gap-4">
            <div className="p-4 bg-primary/30 rounded-xl">
              <Brain className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Daily Briefing</h2>
              <p className="text-gray-400">
                {new Date().toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>
          </div>
        </div>

        {/* Stats overview */}
        <div className="p-6 border-b border-surface-light">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-surface-light rounded-xl">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Flame className="w-5 h-5 text-orange-400" />
                <span className="text-2xl font-bold text-white">
                  {overallStats.studyStreak}
                </span>
              </div>
              <p className="text-xs text-gray-400">Day Streak</p>
            </div>
            <div className="text-center p-4 bg-surface-light rounded-xl">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Target className="w-5 h-5 text-primary" />
                <span className="text-2xl font-bold text-white">
                  {overallStats.averageMastery}%
                </span>
              </div>
              <p className="text-xs text-gray-400">Mastery</p>
            </div>
            <div className="text-center p-4 bg-surface-light rounded-xl">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-amber-400" />
                <span className="text-2xl font-bold text-white">
                  {dueCards.length}
                </span>
              </div>
              <p className="text-xs text-gray-400">Cards Due</p>
            </div>
          </div>
        </div>

        {/* Concepts to review */}
        <div className="p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            Concepts You're Most Likely to Forget
          </h3>

          {reviewDrills.length > 0 ? (
            <div className="space-y-3">
              {reviewDrills.map((drill, index) => {
                const urgency = getUrgency(drill.id);
                const config = urgencyConfig[urgency];

                return (
                  <div
                    key={drill.id}
                    className={`p-4 rounded-xl border border-surface-light ${config.bg} transition-all hover:scale-[1.01]`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-surface-light flex items-center justify-center text-sm font-bold text-white">
                          {index + 1}
                        </div>
                        <div>
                          <p className="text-sm text-gray-400 mb-1">
                            {drill.moduleTitle}
                          </p>
                          <p className="text-white">
                            {drill.question.length > 100
                              ? drill.question.slice(0, 100) + '...'
                              : drill.question}
                          </p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 text-xs font-medium rounded ${config.bg} ${config.color} border border-current/30`}>
                        {config.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-green-400" />
              </div>
              <p className="text-gray-400">
                No urgent reviews! You're on top of your studies.
              </p>
            </div>
          )}
        </div>

        {/* Action buttons */}
        <div className="p-6 border-t border-surface-light bg-surface-light/30">
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="btn-ghost flex-1"
            >
              Maybe Later
            </button>
            <button
              onClick={() => {
                onStartReview();
                onClose();
              }}
              className="btn-primary flex-1 flex items-center justify-center gap-2"
            >
              Start Review
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <p className="text-center text-xs text-gray-500 mt-4">
            Reviewing now maximizes retention with minimal effort.
          </p>
        </div>
      </div>
    </div>
  );
}

export default DailyBriefing;
