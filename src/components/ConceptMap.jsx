import React, { useMemo } from 'react';
import {
  Grid3X3,
  FunctionSquare,
  Target,
  BadgeCheck,
  FlaskConical,
  BarChart3,
  Lock,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { isModuleUnlocked } from '../data/curriculum';

// Icon mapping
const iconMap = {
  Grid3X3,
  FunctionSquare,
  Target,
  BadgeCheck,
  FlaskConical,
  BarChart3
};

/**
 * Get color based on mastery level
 */
function getMasteryColor(mastery, isUnlocked) {
  if (!isUnlocked) return 'bg-gray-700 border-gray-600';
  if (mastery >= 80) return 'bg-green-900/50 border-green-500 glow-green';
  if (mastery >= 50) return 'bg-amber-900/50 border-amber-500';
  if (mastery >= 20) return 'bg-orange-900/50 border-orange-500';
  return 'bg-red-900/50 border-red-500';
}

/**
 * Get badge color class
 */
function getMasteryBadgeClass(mastery, isUnlocked) {
  if (!isUnlocked) return 'mastery-locked';
  if (mastery >= 80) return 'mastery-high';
  if (mastery >= 50) return 'mastery-medium';
  return 'mastery-low';
}

/**
 * Module card component
 */
function ModuleCard({ module, mastery, isUnlocked, onSelect }) {
  const IconComponent = iconMap[module.icon] || Grid3X3;

  return (
    <button
      onClick={() => isUnlocked && onSelect(module)}
      disabled={!isUnlocked}
      className={`
        relative w-full p-5 rounded-xl border-2 transition-all duration-300
        ${getMasteryColor(mastery, isUnlocked)}
        ${isUnlocked
          ? 'cursor-pointer hover:scale-[1.02] hover:shadow-lg'
          : 'cursor-not-allowed opacity-60'
        }
      `}
    >
      {/* Mastery progress bar */}
      {isUnlocked && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-gray-700 rounded-t-xl overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              mastery >= 80 ? 'bg-green-500' :
              mastery >= 50 ? 'bg-amber-500' :
              mastery >= 20 ? 'bg-orange-500' : 'bg-red-500'
            }`}
            style={{ width: `${mastery}%` }}
          />
        </div>
      )}

      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className={`
          p-3 rounded-lg ${isUnlocked ? 'bg-surface-light' : 'bg-gray-800'}
        `}>
          {isUnlocked ? (
            <IconComponent className="w-6 h-6 text-primary" />
          ) : (
            <Lock className="w-6 h-6 text-gray-500" />
          )}
        </div>

        {/* Content */}
        <div className="flex-1 text-left">
          <div className="flex items-center justify-between mb-1">
            <h3 className={`font-semibold ${isUnlocked ? 'text-white' : 'text-gray-400'}`}>
              {module.title}
            </h3>
            <span className={`mastery-badge ${getMasteryBadgeClass(mastery, isUnlocked)}`}>
              {isUnlocked ? `${mastery}%` : 'Locked'}
            </span>
          </div>

          <p className="text-sm text-gray-400 mb-2">
            {module.concept.title}
          </p>

          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>{module.drills.length} drills</span>
            <span>{module.estimatedMinutes} min</span>
          </div>
        </div>

        {/* Arrow */}
        {isUnlocked && (
          <ChevronRight className="w-5 h-5 text-gray-400 self-center" />
        )}
      </div>

      {/* Completed indicator */}
      {mastery >= 80 && (
        <div className="absolute -top-2 -right-2">
          <CheckCircle2 className="w-6 h-6 text-green-500 fill-green-500/20" />
        </div>
      )}
    </button>
  );
}

/**
 * Prerequisite connection line component
 */
function PrerequisiteLine({ from, to, isUnlocked }) {
  return (
    <div className={`
      absolute h-8 w-0.5 left-1/2 -translate-x-1/2
      ${isUnlocked ? 'bg-primary/50' : 'bg-gray-700'}
    `} />
  );
}

/**
 * ConceptMap - Visual dashboard showing modules with confidence heatmap
 */
export function ConceptMap({ onSelectModule }) {
  const { curriculum, masteryLevels, overallStats } = useStudy();

  // Group modules by prerequisite depth
  const modulesByLevel = useMemo(() => {
    const levels = {};
    curriculum.forEach(module => {
      const depth = module.prerequisites.length;
      if (!levels[depth]) levels[depth] = [];
      levels[depth].push(module);
    });
    return levels;
  }, [curriculum]);

  return (
    <div className="space-y-8">
      {/* Header with stats */}
      <div className="bg-surface rounded-xl p-6 border border-surface-light">
        <h2 className="text-xl font-bold text-white mb-4">Knowledge Map</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-surface-light rounded-lg">
            <div className="text-2xl font-bold text-primary">
              {overallStats.averageMastery}%
            </div>
            <div className="text-xs text-gray-400">Overall Mastery</div>
          </div>
          <div className="text-center p-3 bg-surface-light rounded-lg">
            <div className="text-2xl font-bold text-green-400">
              {overallStats.masteredModules}/{overallStats.totalModules}
            </div>
            <div className="text-xs text-gray-400">Modules Mastered</div>
          </div>
          <div className="text-center p-3 bg-surface-light rounded-lg">
            <div className="text-2xl font-bold text-amber-400">
              {overallStats.dueToday}
            </div>
            <div className="text-xs text-gray-400">Due Today</div>
          </div>
          <div className="text-center p-3 bg-surface-light rounded-lg">
            <div className="text-2xl font-bold text-secondary">
              {overallStats.studyStreak}
            </div>
            <div className="text-xs text-gray-400">Day Streak</div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-6 mt-4 text-xs text-gray-400">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-red-500" />
            <span>0-20%</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-orange-500" />
            <span>20-50%</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-amber-500" />
            <span>50-80%</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-green-500" />
            <span>80-100%</span>
          </div>
        </div>
      </div>

      {/* Module grid */}
      <div className="space-y-6">
        {Object.entries(modulesByLevel).map(([level, modules]) => (
          <div key={level} className="relative">
            {/* Level indicator */}
            <div className="flex items-center gap-2 mb-4">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-surface-light" />
              <span className="text-xs text-gray-500 uppercase tracking-wider">
                {level === '0' ? 'Foundation' : `Level ${level}`}
              </span>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-surface-light" />
            </div>

            {/* Modules in this level */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {modules.map(module => {
                const mastery = masteryLevels[module.id] || 0;
                const isUnlocked = isModuleUnlocked(module.id, masteryLevels);

                return (
                  <ModuleCard
                    key={module.id}
                    module={module}
                    mastery={mastery}
                    isUnlocked={isUnlocked}
                    onSelect={onSelectModule}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Help text */}
      <div className="text-center text-sm text-gray-500 py-4">
        <p>Complete foundational topics with 50%+ mastery to unlock advanced modules.</p>
        <p className="mt-1">Regular practice strengthens retention through spaced repetition.</p>
      </div>
    </div>
  );
}

export default ConceptMap;
