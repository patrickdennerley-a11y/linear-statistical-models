import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { IMAGE_PLAYLIST, getRandomKeyword, KEYWORDS } from '../data/imageData';

// Visual effect generators
const generateRandomEffects = () => ({
  hueRotate: Math.floor(Math.random() * 360),
  invert: Math.random() > 0.7 ? 100 : 0,
  saturate: 100 + Math.floor(Math.random() * 300),
  brightness: 80 + Math.floor(Math.random() * 80),
  contrast: 80 + Math.floor(Math.random() * 80),
  scaleX: Math.random() > 0.85 ? -1 : 1,
  scaleY: Math.random() > 0.9 ? -1 : 1,
  rotate: Math.random() > 0.9 ? (Math.random() - 0.5) * 10 : 0,
});

const generateTextOverlay = () => {
  if (Math.random() > 0.7) { // 30% chance of text overlay
    return {
      show: true,
      text: getRandomKeyword().toUpperCase(),
      x: Math.floor(Math.random() * 80) + 10,
      y: Math.floor(Math.random() * 80) + 10,
      color: `hsl(${Math.floor(Math.random() * 360)}, 100%, 50%)`,
      size: Math.floor(Math.random() * 40) + 20,
      rotation: (Math.random() - 0.5) * 30,
    };
  }
  return { show: false };
};

export default function BreakcoreVisualizer({ onStop }) {
  const [currentFrame, setCurrentFrame] = useState(0);
  const [effects, setEffects] = useState(generateRandomEffects());
  const [textOverlay, setTextOverlay] = useState({ show: false });
  const [isRunning, setIsRunning] = useState(true);
  const [fps, setFps] = useState(0);
  const [loadedImages, setLoadedImages] = useState(new Set());

  const frameRef = useRef(0);
  const lastTimeRef = useRef(performance.now());
  const fpsCountRef = useRef(0);
  const fpsTimeRef = useRef(performance.now());
  const animationRef = useRef(null);
  const preloadIndexRef = useRef(0);

  // Preload images in batches
  useEffect(() => {
    const preloadBatch = () => {
      const batchSize = 100;
      const startIdx = preloadIndexRef.current;
      const endIdx = Math.min(startIdx + batchSize, IMAGE_PLAYLIST.length);

      for (let i = startIdx; i < endIdx; i++) {
        const img = new Image();
        img.onload = () => {
          setLoadedImages(prev => new Set([...prev, i]));
        };
        img.src = IMAGE_PLAYLIST[i].url;
      }

      preloadIndexRef.current = endIdx;

      // Continue preloading if more images
      if (endIdx < IMAGE_PLAYLIST.length) {
        setTimeout(preloadBatch, 1000);
      }
    };

    preloadBatch();
  }, []);

  // Main animation loop - 30 FPS (~33ms per frame)
  const animate = useCallback(() => {
    const now = performance.now();
    const elapsed = now - lastTimeRef.current;

    // Target ~33ms per frame (30 FPS)
    if (elapsed >= 33) {
      lastTimeRef.current = now - (elapsed % 33);

      // Update frame
      frameRef.current = (frameRef.current + 1) % IMAGE_PLAYLIST.length;
      setCurrentFrame(frameRef.current);

      // Update effects every frame for maximum chaos
      setEffects(generateRandomEffects());
      setTextOverlay(generateTextOverlay());

      // FPS counter
      fpsCountRef.current++;
      const fpsElapsed = now - fpsTimeRef.current;
      if (fpsElapsed >= 1000) {
        setFps(Math.round((fpsCountRef.current * 1000) / fpsElapsed));
        fpsCountRef.current = 0;
        fpsTimeRef.current = now;
      }
    }

    if (isRunning) {
      animationRef.current = requestAnimationFrame(animate);
    }
  }, [isRunning]);

  useEffect(() => {
    if (isRunning) {
      animationRef.current = requestAnimationFrame(animate);
    }
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isRunning, animate]);

  const togglePause = () => {
    setIsRunning(!isRunning);
  };

  const handleKeyDown = useCallback((e) => {
    if (e.key === ' ' || e.key === 'Escape') {
      e.preventDefault();
      togglePause();
    }
    if (e.key === 'q' || e.key === 'Q') {
      onStop?.();
    }
  }, [onStop]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const currentImage = IMAGE_PLAYLIST[currentFrame];

  const filterStyle = {
    filter: `
      hue-rotate(${effects.hueRotate}deg)
      invert(${effects.invert}%)
      saturate(${effects.saturate}%)
      brightness(${effects.brightness}%)
      contrast(${effects.contrast}%)
    `,
    transform: `
      scaleX(${effects.scaleX})
      scaleY(${effects.scaleY})
      rotate(${effects.rotate}deg)
    `,
  };

  return (
    <div className="visualizer-container">
      {/* Main Image Display */}
      <div className="image-container" style={filterStyle}>
        <img
          src={currentImage.url}
          alt={currentImage.keyword}
          className="visualizer-image"
          loading="eager"
        />
      </div>

      {/* Glitch Overlay Effects */}
      <div className="glitch-overlay" style={{
        opacity: Math.random() > 0.8 ? 0.3 : 0,
        background: `linear-gradient(
          ${Math.random() * 360}deg,
          transparent,
          rgba(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255}, 0.2)
        )`
      }} />

      {/* Scanlines */}
      <div className="scanlines" />

      {/* Text Overlay */}
      {textOverlay.show && (
        <motion.div
          className="text-overlay"
          style={{
            left: `${textOverlay.x}%`,
            top: `${textOverlay.y}%`,
            color: textOverlay.color,
            fontSize: `${textOverlay.size}px`,
            transform: `rotate(${textOverlay.rotation}deg)`,
            textShadow: `
              0 0 10px ${textOverlay.color},
              0 0 20px ${textOverlay.color},
              0 0 30px ${textOverlay.color}
            `
          }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
        >
          {textOverlay.text}
        </motion.div>
      )}

      {/* HUD */}
      <div className="hud">
        <div className="hud-item">FPS: {fps}</div>
        <div className="hud-item">FRAME: {currentFrame}/{IMAGE_PLAYLIST.length}</div>
        <div className="hud-item">LOADED: {loadedImages.size}</div>
        <div className="hud-item keyword-display">{currentImage.keyword.toUpperCase()}</div>
      </div>

      {/* Controls */}
      <div className="controls">
        <button onClick={togglePause} className="control-btn">
          {isRunning ? '[ PAUSE ]' : '[ PLAY ]'}
        </button>
        <button onClick={onStop} className="control-btn stop-btn">
          [ STOP ]
        </button>
        <span className="controls-hint">SPACE to pause | Q to quit</span>
      </div>

      {/* Pause Overlay */}
      {!isRunning && (
        <div className="pause-overlay">
          <motion.div
            className="pause-text"
            animate={{
              opacity: [0.5, 1, 0.5],
              scale: [1, 1.05, 1]
            }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            PAUSED
          </motion.div>
        </div>
      )}
    </div>
  );
}
