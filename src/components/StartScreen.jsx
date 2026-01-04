import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function StartScreen({ onStart }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <AnimatePresence>
      <motion.div
        className="start-screen"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="warning-container">
          <motion.div
            className="warning-box"
            animate={{
              boxShadow: [
                '0 0 20px #ff0000',
                '0 0 40px #ff0000',
                '0 0 20px #ff0000'
              ]
            }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <span className="warning-icon">&#9888;</span>
            <h2 className="warning-title">EPILEPSY WARNING</h2>
            <p className="warning-text">
              This visualizer contains FLASHING LIGHTS, STROBE EFFECTS,
              and RAPIDLY CHANGING IMAGES at 30 FPS.
            </p>
            <p className="warning-text">
              If you have photosensitive epilepsy or are sensitive to
              flashing lights, DO NOT proceed.
            </p>
          </motion.div>
        </div>

        <div className="title-container">
          <motion.h1
            className="main-title"
            animate={{
              textShadow: [
                '0 0 10px #00ff00, 0 0 20px #00ff00',
                '0 0 20px #ff00ff, 0 0 40px #ff00ff',
                '0 0 10px #00ffff, 0 0 20px #00ffff',
                '0 0 10px #00ff00, 0 0 20px #00ff00'
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            BREAKCORE VISUALIZER
          </motion.h1>
          <p className="subtitle">STOCHASTIC PROCESS CHAOS ENGINE</p>
          <p className="info-text">2000 Images | 30 FPS | Maximum Entropy</p>
        </div>

        <motion.button
          className="start-button"
          onClick={onStart}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          animate={{
            backgroundColor: isHovered ? '#ff0000' : '#00ff00',
            color: isHovered ? '#ffffff' : '#000000'
          }}
        >
          [ CLICK TO START ]
        </motion.button>

        <div className="audio-placeholder">
          <p className="audio-text">
            Audio: Connect your own breakcore/drill n bass track
          </p>
          <p className="audio-hint">
            (Audio integration placeholder - add your .mp3/.ogg file)
          </p>
        </div>

        <div className="keywords-preview">
          <p className="keywords-title">FEATURING CONCEPTS:</p>
          <div className="keywords-scroll">
            {[
              'MARKOV CHAINS', 'BROWNIAN MOTION', 'POISSON PROCESS',
              'MARTINGALES', 'RANDOM WALKS', 'ITO CALCULUS',
              'ERGODIC THEORY', 'BIRTH-DEATH PROCESS'
            ].map((keyword, i) => (
              <motion.span
                key={i}
                className="keyword-tag"
                animate={{
                  opacity: [0.5, 1, 0.5],
                  scale: [1, 1.05, 1]
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.2
                }}
              >
                {keyword}
              </motion.span>
            ))}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
