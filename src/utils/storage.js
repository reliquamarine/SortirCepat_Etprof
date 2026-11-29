/**
 * Penyimpanan LocalStorage untuk Rekor Terbaik & Preferensi Pengguna
 */

const HIGH_SCORE_KEY = 'sortircepat_high_score';
const SOUND_MUTED_KEY = 'sortircepat_sound_muted';

export function getHighScore() {
  try {
    const saved = localStorage.getItem(HIGH_SCORE_KEY);
    return saved ? parseInt(saved, 10) : 2450; // default 2,450 seperti di screenshot referensi
  } catch {
    return 2450;
  }
}

export function saveHighScore(score) {
  try {
    const current = getHighScore();
    if (score > current) {
      localStorage.setItem(HIGH_SCORE_KEY, score.toString());
      return { isNewRecord: true, highScore: score };
    }
    return { isNewRecord: false, highScore: current };
  } catch {
    return { isNewRecord: false, highScore: score };
  }
}

export function getSoundPreference() {
  try {
    return localStorage.getItem(SOUND_MUTED_KEY) === 'true';
  } catch {
    return false;
  }
}

export function saveSoundPreference(muted) {
  try {
    localStorage.setItem(SOUND_MUTED_KEY, muted.toString());
  } catch {
    // ignore
  }
}
