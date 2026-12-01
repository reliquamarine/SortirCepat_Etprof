/**
 * Penyimpanan LocalStorage untuk Rekor Terbaik & Preferensi Pengguna
 */

export const HIGH_SCORE_KEY = 'sortircepat_high_score';
const SOUND_MUTED_KEY = 'sortircepat_sound_muted';

function parseValidScore(rawValue) {
  if (rawValue === null || rawValue === undefined || rawValue === '') {
    return 0;
  }
  const parsed = Number.parseInt(rawValue, 10);
  if (!Number.isFinite(parsed) || parsed < 0) {
    return 0;
  }
  return parsed;
}

export function getHighScore() {
  try {
    const saved = localStorage.getItem(HIGH_SCORE_KEY);
    return parseValidScore(saved);
  } catch {
    return 0;
  }
}

export function saveHighScore(score) {
  const validScore =
    typeof score === 'number' && Number.isFinite(score) && score >= 0
      ? Math.floor(score)
      : 0;

  try {
    const current = getHighScore();
    if (validScore > current) {
      localStorage.setItem(HIGH_SCORE_KEY, validScore.toString());
      return { isNewRecord: true, highScore: validScore };
    }
    return { isNewRecord: false, highScore: current };
  } catch {
    return { isNewRecord: false, highScore: validScore };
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
