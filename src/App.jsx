import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Brain,
  BarChart3,
  Settings,
  GraduationCap,
  ChevronLeft,
  Lightbulb,
  TrendingUp,
  RotateCcw,
  Github
} from 'lucide-react';
import { useStudy } from './context/StudyContext';
import { ConceptMap } from './components/ConceptMap';
import { FeynmanBoard } from './components/FeynmanBoard';
import { ActiveRecallCard } from './components/ActiveRecallCard';
import { InteractiveVisualizer } from './components/InteractiveVisualizer';
import { DailyBriefing } from './components/DailyBriefing';

// Tab configuration
const TABS = {
  STUDY: 'study',
  DRILL: 'drill',
  PROGRESS: 'progress'
};

/**
 * Progress Tab Content
 */
function ProgressTab() {
  const { overallStats, curriculum, masteryLevels, resetAllProgress } = useStudy();
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="bg-surface rounded-xl p-6 border border-surface-light">
        <h2 className="text-xl font-bold text-white mb-6">Learning Progress</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-gradient-to-br from-primary/20 to-primary/5 rounded-xl border border-primary/20">
            <div className="text-3xl font-bold text-primary mb-1">
              {overallStats.averageMastery}%
            </div>
            <div className="text-sm text-gray-400">Overall Mastery</div>
          </div>
          <div className="text-center p-4 bg-gradient-to-br from-green-500/20 to-green-500/5 rounded-xl border border-green-500/20">
            <div className="text-3xl font-bold text-green-400 mb-1">
              {overallStats.masteredModules}
            </div>
            <div className="text-sm text-gray-400">Modules Mastered</div>
          </div>
          <div className="text-center p-4 bg-gradient-to-br from-amber-500/20 to-amber-500/5 rounded-xl border border-amber-500/20">
            <div className="text-3xl font-bold text-amber-400 mb-1">
              {overallStats.totalReviews}
            </div>
            <div className="text-sm text-gray-400">Total Reviews</div>
          </div>
          <div className="text-center p-4 bg-gradient-to-br from-secondary/20 to-secondary/5 rounded-xl border border-secondary/20">
            <div className="text-3xl font-bold text-secondary mb-1">
              {overallStats.studyStreak}
            </div>
            <div className="text-sm text-gray-400">Day Streak</div>
          </div>
        </div>
      </div>

      {/* Module Progress */}
      <div className="bg-surface rounded-xl p-6 border border-surface-light">
        <h3 className="text-lg font-semibold text-white mb-4">Module Breakdown</h3>

        <div className="space-y-4">
          {curriculum.map(module => {
            const mastery = masteryLevels[module.id] || 0;
            const barColor = mastery >= 80 ? 'bg-green-500' :
                            mastery >= 50 ? 'bg-amber-500' :
                            mastery >= 20 ? 'bg-orange-500' : 'bg-red-500';

            return (
              <div key={module.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-300">
                    {module.title}
                  </span>
                  <span className="text-sm text-gray-400">{mastery}%</span>
                </div>
                <div className="h-2 bg-surface-light rounded-full overflow-hidden">
                  <div
                    className={`h-full ${barColor} transition-all duration-500`}
                    style={{ width: `${mastery}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Study Statistics */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-surface rounded-xl p-6 border border-surface-light">
          <h3 className="text-lg font-semibold text-white mb-4">Review Statistics</h3>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Cards Reviewed</span>
              <span className="text-white">{overallStats.totalCards}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Mastered (21+ day interval)</span>
              <span className="text-green-400">{overallStats.mastered}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Due Today</span>
              <span className="text-amber-400">{overallStats.dueToday}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Avg. Ease Factor</span>
              <span className="text-white">{overallStats.avgEaseFactor.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-xl p-6 border border-surface-light">
          <h3 className="text-lg font-semibold text-white mb-4">Drill Completion</h3>
          <div className="relative pt-4">
            <div className="flex items-center justify-center">
              <div className="relative">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    fill="none"
                    stroke="#334155"
                    strokeWidth="12"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    fill="none"
                    stroke="url(#gradient)"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={`${(overallStats.completedDrills / overallStats.totalDrills) * 352} 352`}
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">
                      {overallStats.completedDrills}
                    </div>
                    <div className="text-xs text-gray-400">
                      of {overallStats.totalDrills}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reset Progress */}
      <div className="bg-surface rounded-xl p-6 border border-red-900/30">
        <h3 className="text-lg font-semibold text-white mb-2">Danger Zone</h3>
        <p className="text-sm text-gray-400 mb-4">
          Reset all learning progress. This cannot be undone.
        </p>

        {showResetConfirm ? (
          <div className="flex gap-3">
            <button
              onClick={() => {
                resetAllProgress();
                setShowResetConfirm(false);
              }}
              className="btn-danger flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Confirm Reset
            </button>
            <button
              onClick={() => setShowResetConfirm(false)}
              className="btn-ghost"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            onClick={() => setShowResetConfirm(true)}
            className="btn-ghost text-red-400 hover:bg-red-900/30"
          >
            Reset All Progress
          </button>
        )}
      </div>
    </div>
  );
}

/**
 * Study Tab Content
 */
function StudyTab({ selectedModule, onSelectModule, onBackToMap }) {
  const [studyMode, setStudyMode] = useState('concept'); // 'concept', 'feynman', 'visualize'

  if (!selectedModule) {
    return <ConceptMap onSelectModule={onSelectModule} />;
  }

  return (
    <div className="space-y-6">
      {/* Back button and module info */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBackToMap}
          className="btn-ghost flex items-center gap-2"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Map
        </button>

        <div className="flex gap-2">
          <button
            onClick={() => setStudyMode('concept')}
            className={`btn-ghost flex items-center gap-2 ${studyMode === 'concept' ? 'bg-primary/20 text-primary' : ''}`}
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden sm:inline">Concepts</span>
          </button>
          <button
            onClick={() => setStudyMode('feynman')}
            className={`btn-ghost flex items-center gap-2 ${studyMode === 'feynman' ? 'bg-secondary/20 text-secondary' : ''}`}
          >
            <Lightbulb className="w-4 h-4" />
            <span className="hidden sm:inline">Feynman</span>
          </button>
          <button
            onClick={() => setStudyMode('visualize')}
            className={`btn-ghost flex items-center gap-2 ${studyMode === 'visualize' ? 'bg-amber-500/20 text-amber-400' : ''}`}
          >
            <TrendingUp className="w-4 h-4" />
            <span className="hidden sm:inline">Visualize</span>
          </button>
        </div>
      </div>

      {/* Module title */}
      <div className="bg-surface rounded-xl p-4 border border-surface-light">
        <h2 className="text-xl font-bold text-white">{selectedModule.title}</h2>
        <p className="text-sm text-gray-400">{selectedModule.concept.title}</p>
      </div>

      {/* Content based on mode */}
      {studyMode === 'concept' && (
        <ConceptContent module={selectedModule} />
      )}

      {studyMode === 'feynman' && (
        <FeynmanBoard module={selectedModule} />
      )}

      {studyMode === 'visualize' && (
        <InteractiveVisualizer />
      )}
    </div>
  );
}

/**
 * Concept content display
 */
function ConceptContent({ module }) {
  const { BlockMath } = require('react-katex');

  return (
    <div className="space-y-6">
      {module.concept.sections.map((section, index) => (
        <div
          key={index}
          className="bg-surface rounded-xl p-6 border border-surface-light"
        >
          <h3 className="text-lg font-semibold text-white mb-4">
            {section.heading}
          </h3>

          <p className="text-gray-300 leading-relaxed mb-4">
            {section.content}
          </p>

          {section.latex && (
            <div className="bg-surface-light/50 rounded-lg p-4 overflow-x-auto mb-4">
              <BlockMath math={section.latex} />
            </div>
          )}

          {section.explanation && (
            <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
              <p className="text-sm text-gray-300 italic">
                {section.explanation}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/**
 * Drill Tab Content
 */
function DrillTab() {
  const { curriculum, dueCards, getAllDrills } = useStudy();
  const [selectedModuleId, setSelectedModuleId] = useState(null);

  // Get drills based on selection
  const drills = selectedModuleId
    ? curriculum.find(m => m.id === selectedModuleId)?.drills || []
    : getAllDrills().filter(d => dueCards.includes(d.id));

  const moduleTitle = selectedModuleId
    ? curriculum.find(m => m.id === selectedModuleId)?.title
    : 'Due for Review';

  return (
    <div className="space-y-6">
      {/* Module selector */}
      <div className="bg-surface rounded-xl p-4 border border-surface-light">
        <h3 className="text-sm font-medium text-gray-400 mb-3">Select Module</h3>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedModuleId(null)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              !selectedModuleId
                ? 'bg-primary text-white'
                : 'bg-surface-light text-gray-400 hover:text-white'
            }`}
          >
            Due Today ({dueCards.length})
          </button>
          {curriculum.map(module => (
            <button
              key={module.id}
              onClick={() => setSelectedModuleId(module.id)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                selectedModuleId === module.id
                  ? 'bg-primary text-white'
                  : 'bg-surface-light text-gray-400 hover:text-white'
              }`}
            >
              {module.title}
            </button>
          ))}
        </div>
      </div>

      {/* Flashcards */}
      <ActiveRecallCard
        drills={drills}
        moduleTitle={moduleTitle}
      />
    </div>
  );
}

/**
 * Main App Component
 */
function App() {
  const { showDailyBriefing, dismissDailyBriefing, cardsToReview } = useStudy();

  const [activeTab, setActiveTab] = useState(TABS.STUDY);
  const [selectedModule, setSelectedModule] = useState(null);
  const [showBriefing, setShowBriefing] = useState(false);

  // Show daily briefing on mount if there are cards to review
  useEffect(() => {
    if (showDailyBriefing && cardsToReview.length > 0) {
      setShowBriefing(true);
    }
  }, [showDailyBriefing, cardsToReview]);

  const handleSelectModule = (module) => {
    setSelectedModule(module);
  };

  const handleBackToMap = () => {
    setSelectedModule(null);
  };

  const handleStartReview = () => {
    setActiveTab(TABS.DRILL);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Daily Briefing Modal */}
      <DailyBriefing
        isOpen={showBriefing}
        onClose={() => {
          setShowBriefing(false);
          dismissDailyBriefing();
        }}
        onStartReview={handleStartReview}
      />

      {/* Header */}
      <header className="sticky top-0 z-40 bg-surface/80 backdrop-blur-lg border-b border-surface-light">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-primary to-secondary rounded-lg">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">LSM Mastery</h1>
                <p className="text-xs text-gray-400 hidden sm:block">
                  Linear Statistical Models
                </p>
              </div>
            </div>

            {/* Tab Navigation */}
            <nav className="flex items-center gap-1">
              <button
                onClick={() => {
                  setActiveTab(TABS.STUDY);
                  setSelectedModule(null);
                }}
                className={activeTab === TABS.STUDY ? 'tab-active' : 'tab'}
              >
                <BookOpen className="w-4 h-4 inline mr-2" />
                <span className="hidden sm:inline">Study</span>
              </button>
              <button
                onClick={() => setActiveTab(TABS.DRILL)}
                className={activeTab === TABS.DRILL ? 'tab-active' : 'tab'}
              >
                <Brain className="w-4 h-4 inline mr-2" />
                <span className="hidden sm:inline">Drill</span>
              </button>
              <button
                onClick={() => setActiveTab(TABS.PROGRESS)}
                className={activeTab === TABS.PROGRESS ? 'tab-active' : 'tab'}
              >
                <BarChart3 className="w-4 h-4 inline mr-2" />
                <span className="hidden sm:inline">Progress</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {activeTab === TABS.STUDY && (
          <StudyTab
            selectedModule={selectedModule}
            onSelectModule={handleSelectModule}
            onBackToMap={handleBackToMap}
          />
        )}

        {activeTab === TABS.DRILL && (
          <DrillTab />
        )}

        {activeTab === TABS.PROGRESS && (
          <ProgressTab />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-surface-light py-6 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-sm text-gray-500">
            LSM Mastery - Learn Linear Statistical Models with Active Recall & Spaced Repetition
          </p>
          <p className="text-xs text-gray-600 mt-2">
            Built with cognitive science principles: Feynman Technique, SM-2 Algorithm, Interleaving
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
