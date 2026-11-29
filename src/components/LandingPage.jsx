import React from 'react';
import { Play, Leaf, Recycle, Trash2, ArrowLeft, ArrowDown, ArrowRight } from 'lucide-react';

export default function LandingPage({ onStartGame }) {
  return (
    <div className="landing-container">
      <div className="landing-grid">
        {/* Left Column: Hero Content */}
        <div className="hero-section">
          {/* Badge */}
          <div className="hero-badge">
            <span className="badge-dot"></span>
            <span className="badge-text">Tantangan Sortir Cepat • 60 Detik</span>
          </div>

          {/* Headline */}
          <h1 className="hero-title">
            Bukan Sekadar Tong:
            <br />
            Uji Insting Pilah
            <br />
            <span className="hero-title-accent">Sampahmu.</span>
          </h1>

          {/* Description */}
          <p className="hero-description">
            <strong>Pilah cepat sebelum sampai TPA!</strong> Hadapi 25+ sampah
            harian dan hindari jebakan mengecoh seperti struk thermal, kardus
            berminyak, dan <em>paper cup</em>.
          </p>

          {/* Start CTA Button */}
          <div className="hero-cta-group">
            <button
              type="button"
              className="btn-primary-start"
              onClick={onStartGame}
              autoFocus
            >
              <Play size={20} className="play-icon-fill" />
              <span>Mulai Sortir</span>
            </button>
          </div>

          {/* Keyboard & touch helper hint */}
          <div className="hero-controls-hint">
            <span className="hint-label">Kontrol Cepat Keyboard:</span>
            <div className="hint-keys">
              <span className="key-chip">
                <ArrowLeft size={13} /> Organik
              </span>
              <span className="key-chip">
                <ArrowDown size={13} /> Daur Ulang
              </span>
              <span className="key-chip">
                <ArrowRight size={13} /> Residu/B3
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: 3 Category Info Cards */}
        <div className="categories-section">
          {/* Card 1: Organik */}
          <div className="category-card card-organik">
            <div className="category-icon-box bg-organik">
              <Leaf size={24} color="#ffffff" />
            </div>
            <div className="category-text">
              <h2 className="category-name">
                Organik <span className="category-subname">(Tong Hijau)</span>
              </h2>
              <p className="category-desc">
                Sisa makanan, kulit buah, daun & bahan alami terurai
              </p>
            </div>
          </div>

          {/* Card 2: Daur Ulang */}
          <div className="category-card card-daur-ulang">
            <div className="category-icon-box bg-daur-ulang">
              <Recycle size={24} color="#ffffff" />
            </div>
            <div className="category-text">
              <h2 className="category-name">
                Daur Ulang <span className="category-subname">(Tong Kuning)</span>
              </h2>
              <p className="category-desc">
                Plastik kosong bersih, kardus kering, kaleng & kaca
              </p>
            </div>
          </div>

          {/* Card 3: Residu & B3 */}
          <div className="category-card card-residu">
            <div className="category-icon-box bg-residu">
              <Trash2 size={24} color="#ffffff" />
            </div>
            <div className="category-text">
              <h2 className="category-name">
                Residu & B3 <span className="category-subname">(Tong Merah)</span>
              </h2>
              <p className="category-desc">
                Terkontaminasi minyak/kotoran, multilayer, & bahan beracun
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
