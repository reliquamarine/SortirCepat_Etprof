import React from 'react';
import { Volume2, VolumeX, RotateCcw } from 'lucide-react';
import sortirCepatLogo from '../assets/sortircepat.png';

export default function Navbar({
  highScore,
  isMuted,
  onToggleSound,
  currentScreen,
  onGoHome,
}) {
  return (
    <header className="navbar-container">
      <div className="navbar-content">
        {/* Brand logo & tagline */}
        <div
          className="brand-group"
          onClick={currentScreen !== 'landing' ? onGoHome : undefined}
          role={currentScreen !== 'landing' ? 'button' : undefined}
          style={{ cursor: currentScreen !== 'landing' ? 'pointer' : 'default' }}
          title={currentScreen !== 'landing' ? 'Kembali ke Beranda' : undefined}
        >
          <div className="brand-icon-box">
            <img
              src={sortirCepatLogo}
              alt="Logo SortirCepat"
              className="brand-logo-img"
            />
          </div>
          <div className="brand-text">
            <span className="brand-name">SortirCepat</span>
            <span className="brand-tagline">Bukan Sekadar Tong</span>
          </div>
        </div>

        {/* Right actions: High score pill & sound toggle */}
        <div className="navbar-actions">
          <div className="rekor-pill">
            <span className="rekor-text">
              Rekor: <strong>{highScore.toLocaleString('id-ID')}</strong>
            </span>
          </div>

          <button
            type="button"
            className="sound-toggle-btn"
            onClick={onToggleSound}
            title={isMuted ? 'Nyalakan Suara' : 'Matikan Suara'}
            aria-label={isMuted ? 'Nyalakan Suara' : 'Matikan Suara'}
          >
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>

          {currentScreen === 'gameplay' && (
            <button
              type="button"
              className="navbar-exit-btn"
              onClick={onGoHome}
              title="Keluar dari sesi permainan"
            >
              <RotateCcw size={16} />
              <span>Keluar</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
