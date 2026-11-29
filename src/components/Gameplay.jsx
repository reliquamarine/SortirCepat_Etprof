import React, { useState, useEffect, useRef, useCallback } from 'react';
import { TrashDeck, CATEGORIES } from '../data/trashItems';
import { sound } from '../utils/audio';
import TrashCard from './TrashCard';
import SortingBins from './SortingBins';
import InstantFeedbackToast from './InstantFeedbackToast';
import { Flame, Clock } from 'lucide-react';

const GAME_DURATION_SECONDS = 60;
const INITIAL_LIVES = 5;

export default function Gameplay({ onGameOver }) {
  // Game state
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION_SECONDS);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(INITIAL_LIVES);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [feedbackState, setFeedbackState] = useState(null); // 'correct' | 'wrong' | null
  const [activeFeedbackBin, setActiveFeedbackBin] = useState(null);
  const [instantToast, setInstantToast] = useState(null);

  // Deck shuffler: memastikan seluruh item muncul satu per satu tanpa pengulangan dalam 1 siklus
  const [deck] = useState(() => new TrashDeck());

  // Current item & session history
  const [currentItem, setCurrentItem] = useState(() => deck.drawNext());
  const [cardKey, setCardKey] = useState(0);
  const sessionRecordsRef = useRef([]);
  const itemStartTimeRef = useRef(0);
  const isGameOverRef = useRef(false);

  // Initialize start time on mount
  useEffect(() => {
    itemStartTimeRef.current = performance.now();
  }, []);

  // Finish trigger helper using ref to avoid circular effect dependencies
  const triggerFinish = useCallback(
    (reason) => {
      if (isGameOverRef.current) return;
      isGameOverRef.current = true;

      if (reason === 'time_up') {
        sound.playVictory();
      } else {
        sound.playGameOver();
      }

      // Calculate final stats
      const records = sessionRecordsRef.current;
      const correctCount = records.filter((r) => r.isCorrect).length;
      const wrongCount = records.filter((r) => !r.isCorrect).length;
      const totalSorted = records.length;
      const accuracy =
        totalSorted > 0 ? Math.round((correctCount / totalSorted) * 100) : 0;

      // Calculate total weight saved (from correct items)
      const totalWeightKg = records
        .filter((r) => r.isCorrect)
        .reduce((sum, r) => sum + (r.item.weightKg || 0.2), 0);

      onGameOver({
        finishReason: reason, // 'time_up' | 'lives_out'
        score,
        accuracy,
        correctCount,
        wrongCount,
        maxCombo,
        totalWeightKg: parseFloat(totalWeightKg.toFixed(1)),
        records,
      });
    },
    [onGameOver, score, maxCombo]
  );

  const triggerFinishRef = useRef(triggerFinish);
  useEffect(() => {
    triggerFinishRef.current = triggerFinish;
  }, [triggerFinish]);

  // Timer Countdown Effect (60 Detik tetap fair dan berjalan konsisten)
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          triggerFinishRef.current('time_up');
          return 0;
        }
        if (prev <= 10) {
          sound.playTick();
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Check game over when lives reach 0
  useEffect(() => {
    if (lives <= 0 && !isGameOverRef.current) {
      triggerFinish('lives_out');
    }
  }, [lives, triggerFinish]);

  // Handle player category selection
  const handleSortItem = useCallback(
    (chosenCategory) => {
      if (isGameOverRef.current) return;

      const item = currentItem;
      const isCorrect = item.category === chosenCategory;
      const now = performance.now();
      const timeSpentSec = (now - itemStartTimeRef.current) / 1000;

      // Highlight target bin briefly
      setActiveFeedbackBin(chosenCategory);
      setTimeout(() => setActiveFeedbackBin(null), 300);

      // Record this attempt
      sessionRecordsRef.current.push({
        item,
        chosenCategory,
        isCorrect,
        timestamp: Date.now(),
      });

      if (isCorrect) {
        // Correct classification
        const newCombo = combo + 1;
        setCombo(newCombo);
        setMaxCombo((prev) => Math.max(prev, newCombo));

        if (newCombo >= 3) {
          sound.playCombo(newCombo);
        } else {
          sound.playCorrect();
        }

        // Base points + speed bonus + combo multiplier
        const basePoints = 100;
        const speedBonus = Math.max(0, Math.round((3 - timeSpentSec) * 20));
        const comboMultiplier =
          newCombo >= 8 ? 2.0 : newCombo >= 5 ? 1.5 : newCombo >= 3 ? 1.25 : 1.0;
        const addedScore = Math.round((basePoints + speedBonus) * comboMultiplier);

        setScore((prev) => prev + addedScore);
        setFeedbackState('correct');

        // Bonus: restore 1 life every 5 combo streak (max 5)
        if (newCombo % 5 === 0) {
          setLives((prev) => Math.min(INITIAL_LIVES, prev + 1));
        }

        // Advance to next card from the non-repeating deck
        setTimeout(() => {
          setFeedbackState(null);
          setCurrentItem(deck.drawNext());
          setCardKey((prev) => prev + 1);
          itemStartTimeRef.current = performance.now();
        }, 180);
      } else {
        // Wrong classification
        sound.playWrong();
        setCombo(0);
        setLives((prev) => Math.max(0, prev - 1));
        setFeedbackState('wrong');

        // Educational feedback ringkas dan terfokus pada alasan utama
        const categoryMeta =
          CATEGORIES[item.category.toUpperCase()] || CATEGORIES.RESIDU;
        setInstantToast({
          id: cardKey + 1,
          item,
          isTrap: item.isTrap,
          categoryName: categoryMeta.name,
          categoryTag: categoryMeta.tag,
          categoryColor: categoryMeta.color,
          categoryBgColor: categoryMeta.bgColor,
          categoryBorderColor: categoryMeta.borderColor,
          shortFeedback:
            item.shortFeedback || item.misconception || 'Pastikan memilah ke kategori yang tepat.',
        });

        // Advance to next card from the non-repeating deck
        setTimeout(() => {
          setFeedbackState(null);
          setCurrentItem(deck.drawNext());
          setCardKey((prev) => prev + 1);
          itemStartTimeRef.current = performance.now();
        }, 320);
      }
    },
    [currentItem, combo, cardKey, deck]
  );

  // Keyboard navigation listener (←, ↓, → and A, S, D)
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't capture if user is in an input or textarea
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;

      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        handleSortItem('organik');
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        handleSortItem('daur_ulang');
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        handleSortItem('residu');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleSortItem]);

  return (
    <div className="gameplay-container">
      {/* 1. Status Bar (Score, Timer, Earth Health/Lives, Combo) */}
      <div className="status-bar-card">
        {/* Score & Combo */}
        <div className="status-group status-score-group">
          <div className="status-label">SKOR</div>
          <div className="status-value-row">
            <span className="status-score-number">
              {score.toLocaleString('id-ID')}
            </span>
            {combo >= 2 && (
              <span className="status-combo-badge animate-pulse">
                <Flame size={15} className="flame-icon" />
                <span>x{combo}</span>
              </span>
            )}
          </div>
        </div>

        {/* Timer countdown (60s) */}
        <div className="status-group status-timer-group">
          <div className="status-label">SISA WAKTU</div>
          <div className={`status-timer-box ${timeLeft <= 10 ? 'timer-danger' : ''}`}>
            <Clock size={18} className="timer-icon" />
            <span className="timer-seconds">{timeLeft}s</span>
          </div>
        </div>

        {/* Earth Health / Nyawa Bumi */}
        <div className="status-group status-earth-group">
          <div className="status-label">KESEHATAN BUMI</div>
          <div className="earth-lives-container" title={`Sisa Nyawa: ${lives} dari 5`}>
            {Array.from({ length: INITIAL_LIVES }).map((_, idx) => (
              <span
                key={idx}
                className={`earth-emoji-item ${idx < lives ? 'earth-alive' : 'earth-dead'}`}
              >
                {idx < lives ? '🌍' : '💀'}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Instant Toast Notification (Edukasi Ringkas & Tidak Menghalangi Input) */}
      <div className="toast-anchor-area">
        {instantToast && (
          <InstantFeedbackToast key={instantToast.id} feedback={instantToast} />
        )}
      </div>

      {/* 3. Center Area: Trash Item Card */}
      <div className="gameplay-center-area">
        <TrashCard
          key={cardKey}
          item={currentItem}
          onChooseCategory={handleSortItem}
          feedbackState={feedbackState}
        />
      </div>

      {/* 4. Bottom Area: 3 Sorting Bins */}
      <div className="gameplay-bottom-area">
        <SortingBins
          onSelectCategory={handleSortItem}
          activeFeedbackBin={activeFeedbackBin}
        />
      </div>
    </div>
  );
}
