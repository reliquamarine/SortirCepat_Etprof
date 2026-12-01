import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import Gameplay from './components/Gameplay';
import EndScreen from './components/EndScreen';
import {
  getHighScore,
  saveHighScore,
  getSoundPreference,
  saveSoundPreference,
} from './utils/storage';
import { sound } from './utils/audio';
import './App.css';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('landing'); // 'landing' | 'gameplay' | 'gameover'
  const [gameSessionId, setGameSessionId] = useState(1);
  const [highScore, setHighScore] = useState(getHighScore);
  const [isMuted, setIsMuted] = useState(getSoundPreference);
  const [lastStats, setLastStats] = useState(null);

  // Sync initial sound mute state
  useEffect(() => {
    sound.setMuted(isMuted);
  }, [isMuted]);

  // Toggle sound
  const handleToggleSound = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    saveSoundPreference(nextMuted);
    sound.setMuted(nextMuted);
  };

  // Start game session
  const handleStartGame = () => {
    sound.init(); // Initialize audio context on user gesture
    setGameSessionId((prev) => prev + 1);
    setCurrentScreen('gameplay');
  };

  // Game over callback from gameplay
  const handleGameOver = (stats) => {
    const result = saveHighScore(stats.score);
    setHighScore(result.highScore);
    setLastStats({
      ...stats,
      bestScore: result.highScore,
      isNewRecord: result.isNewRecord,
    });
    setCurrentScreen('gameover');
  };

  // Play again callback from EndScreen
  const handlePlayAgain = () => {
    sound.init();
    setGameSessionId((prev) => prev + 1);
    setCurrentScreen('gameplay');
  };

  // Return to landing screen
  const handleGoHome = () => {
    setCurrentScreen('landing');
  };

  return (
    <div className="app-root">
      {/* Top Fixed / Sticky Navigation Bar */}
      <Navbar
        highScore={highScore}
        isMuted={isMuted}
        onToggleSound={handleToggleSound}
        currentScreen={currentScreen}
        onGoHome={handleGoHome}
      />

      {/* Main Screen Container */}
      <main className="main-content">
        {currentScreen === 'landing' && (
          <LandingPage onStartGame={handleStartGame} />
        )}

        {currentScreen === 'gameplay' && (
          <Gameplay
            key={gameSessionId} // fresh mount per session
            onGameOver={handleGameOver}
          />
        )}

        {currentScreen === 'gameover' && lastStats && (
          <EndScreen
            stats={lastStats}
            onPlayAgain={handlePlayAgain}
          />
        )}
      </main>
    </div>
  );
}
