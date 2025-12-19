import React, { useState, useEffect } from 'react';
import { BlockMath, InlineMath } from 'react-katex';
import {
  Lightbulb,
  Eye,
  EyeOff,
  Save,
  RotateCcw,
  CheckCircle,
  AlertCircle,
  BookOpen
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';

/**
 * Render content with LaTeX support
 */
function RenderContent({ content, latex }) {
  return (
    <div className="space-y-3">
      <p className="text-gray-300 leading-relaxed">{content}</p>
      {latex && (
        <div className="bg-surface-light/50 rounded-lg p-4 overflow-x-auto">
          <BlockMath math={latex} />
        </div>
      )}
    </div>
  );
}

/**
 * FeynmanBoard - Metacognitive learning through the Feynman Technique
 */
export function FeynmanBoard({ module }) {
  const { userProgress, saveFeynmanNote, updateStudyStreak } = useStudy();

  // Local state
  const [userExplanation, setUserExplanation] = useState('');
  const [showTruth, setShowTruth] = useState(false);
  const [currentSection, setCurrentSection] = useState(0);
  const [isSaved, setIsSaved] = useState(false);

  // Load saved note if exists
  useEffect(() => {
    const savedNote = userProgress.feynmanNotes[module?.id];
    if (savedNote) {
      setUserExplanation(savedNote.content);
    } else {
      setUserExplanation('');
    }
    setShowTruth(false);
    setCurrentSection(0);
  }, [module?.id, userProgress.feynmanNotes]);

  if (!module) {
    return (
      <div className="card text-center py-12">
        <BookOpen className="w-12 h-12 text-gray-500 mx-auto mb-4" />
        <p className="text-gray-400">Select a module to begin the Feynman Technique</p>
      </div>
    );
  }

  const sections = module.concept.sections;
  const section = sections[currentSection];

  const handleSave = () => {
    saveFeynmanNote(module.id, userExplanation);
    updateStudyStreak();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleReset = () => {
    setUserExplanation('');
    setShowTruth(false);
  };

  const handleNextSection = () => {
    if (currentSection < sections.length - 1) {
      setCurrentSection(prev => prev + 1);
      setShowTruth(false);
    }
  };

  const handlePrevSection = () => {
    if (currentSection > 0) {
      setCurrentSection(prev => prev - 1);
      setShowTruth(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-surface rounded-xl p-6 border border-surface-light">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-secondary/20 rounded-lg">
            <Lightbulb className="w-6 h-6 text-secondary" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-white mb-1">
              Feynman Technique
            </h2>
            <p className="text-gray-400 text-sm">
              Explain the concept in simple terms as if teaching someone new.
              This reveals gaps in your understanding.
            </p>
          </div>
        </div>

        {/* Module info */}
        <div className="mt-4 p-4 bg-surface-light rounded-lg">
          <h3 className="font-semibold text-white">{module.title}</h3>
          <p className="text-sm text-gray-400 mt-1">{module.concept.title}</p>
        </div>
      </div>

      {/* Section navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {sections.map((s, idx) => (
          <button
            key={idx}
            onClick={() => {
              setCurrentSection(idx);
              setShowTruth(false);
            }}
            className={`
              px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all
              ${idx === currentSection
                ? 'bg-primary text-white'
                : 'bg-surface-light text-gray-400 hover:text-white'
              }
            `}
          >
            {s.heading}
          </button>
        ))}
      </div>

      {/* Current section topic */}
      <div className="bg-surface rounded-xl p-6 border border-surface-light">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">
            Topic: {section.heading}
          </h3>
          <span className="text-sm text-gray-400">
            {currentSection + 1} / {sections.length}
          </span>
        </div>

        {/* Brief hint */}
        <div className="p-4 bg-amber-900/20 border border-amber-700/30 rounded-lg mb-4">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-amber-200">
              <strong>Hint:</strong> {section.content.slice(0, 100)}...
            </p>
          </div>
        </div>

        {/* User's explanation area */}
        <div className="space-y-4">
          <label className="block text-sm font-medium text-gray-300">
            Your Simple Explanation:
          </label>
          <textarea
            value={userExplanation}
            onChange={(e) => setUserExplanation(e.target.value)}
            placeholder="Explain this concept as if you're teaching a friend who knows basic math but nothing about statistics. Use simple language and analogies..."
            className="textarea h-40"
          />

          {/* Character count */}
          <div className="flex justify-between text-xs text-gray-500">
            <span>
              {userExplanation.length > 50 && (
                <span className="text-green-400">Good length! </span>
              )}
              Try to write at least 50 words.
            </span>
            <span>{userExplanation.length} characters</span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-3 mt-6">
          <button
            onClick={() => setShowTruth(!showTruth)}
            className="btn-secondary flex items-center gap-2"
          >
            {showTruth ? (
              <>
                <EyeOff className="w-4 h-4" />
                Hide Truth
              </>
            ) : (
              <>
                <Eye className="w-4 h-4" />
                Reveal Truth
              </>
            )}
          </button>

          <button
            onClick={handleSave}
            className="btn-primary flex items-center gap-2"
            disabled={userExplanation.length < 10}
          >
            {isSaved ? (
              <>
                <CheckCircle className="w-4 h-4" />
                Saved!
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                Save Note
              </>
            )}
          </button>

          <button
            onClick={handleReset}
            className="btn-ghost flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>
      </div>

      {/* Truth reveal */}
      {showTruth && (
        <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl p-6 border border-primary/30 animate-fade-in">
          <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            Rigorous Definition
          </h4>

          <RenderContent content={section.content} latex={section.latex} />

          {section.explanation && (
            <div className="mt-4 p-4 bg-surface/50 rounded-lg">
              <p className="text-sm text-gray-300 italic">
                {section.explanation}
              </p>
            </div>
          )}

          {/* Self-assessment */}
          <div className="mt-6 p-4 bg-surface rounded-lg">
            <p className="text-sm font-medium text-gray-300 mb-3">
              Compare your explanation with the truth:
            </p>
            <div className="space-y-2 text-sm">
              <label className="flex items-center gap-2 text-gray-400 cursor-pointer hover:text-white">
                <input type="radio" name="assessment" className="text-primary" />
                My explanation captured the key ideas
              </label>
              <label className="flex items-center gap-2 text-gray-400 cursor-pointer hover:text-white">
                <input type="radio" name="assessment" className="text-primary" />
                I missed some important details
              </label>
              <label className="flex items-center gap-2 text-gray-400 cursor-pointer hover:text-white">
                <input type="radio" name="assessment" className="text-primary" />
                I need to study this more
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between">
        <button
          onClick={handlePrevSection}
          disabled={currentSection === 0}
          className="btn-ghost"
        >
          Previous Section
        </button>
        <button
          onClick={handleNextSection}
          disabled={currentSection === sections.length - 1}
          className="btn-primary"
        >
          Next Section
        </button>
      </div>
    </div>
  );
}

export default FeynmanBoard;
