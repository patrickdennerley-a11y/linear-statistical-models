import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import StartScreen from './components/StartScreen';
import BreakcoreVisualizer from './components/BreakcoreVisualizer';

export default function App() {
  const [isStarted, setIsStarted] = useState(false);

  const handleStart = () => {
    setIsStarted(true);
  };

  const handleStop = () => {
    setIsStarted(false);
  };

  return (
    <div className="app">
      <AnimatePresence mode="wait">
        {!isStarted ? (
          <StartScreen key="start" onStart={handleStart} />
        ) : (
          <BreakcoreVisualizer key="visualizer" onStop={handleStop} />
        )}
      </AnimatePresence>
    </div>
  );
}
