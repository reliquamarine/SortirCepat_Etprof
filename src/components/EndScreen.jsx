import React, { useState, useEffect, useMemo, useRef } from 'react';
import confetti from 'canvas-confetti';
import ItemIcon from './ItemIcon';
import { CATEGORIES } from '../data/trashItems';
import {
  RotateCcw,
  Share2,
  Check,
  CheckCircle2,
  AlertTriangle,
  ChevronDown,
  X,
  Trophy,
} from 'lucide-react';

/**
 * Kartu detail edukasi 4 bagian (dipakai oleh panel kanan desktop dan pop-down mobile portrait)
 */
function EducationDetailCard({ item, onCloseMobile }) {
  const categoryMeta =
    CATEGORIES[item.category.toUpperCase()] || CATEGORIES.RESIDU;

  return (
    <div className="edu-detail-card">
      {/* Header with Category Badge */}
      <div className="detail-top-bar">
        <div className="detail-header-left">
          <div className="detail-icon-circle">
            <ItemIcon name={item.icon} size={28} />
          </div>
          <div>
            <span className="detail-composition-tag">
              Komposisi : {item.composition} • Estimasi bobot: ~{item.weightKg} kg
            </span>
            <h3 className="detail-item-title">{item.name}</h3>
          </div>
        </div>

        <div className="detail-header-right">
          <span
            className="detail-category-badge"
            style={{
              backgroundColor: categoryMeta.bgColor,
              borderColor: categoryMeta.borderColor,
              color: categoryMeta.color,
            }}
          >
            {categoryMeta.name}
          </span>
          {onCloseMobile && (
            <button
              type="button"
              className="edu-mobile-close-btn"
              onClick={onCloseMobile}
              aria-label={`Tutup detail ${item.name}`}
              title="Tutup"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Box 1: Miskonsepsi Umum (Pink Box) */}
      <div className="detail-box box-misconception">
        <h4 className="box-title text-red-700">Miskonsepsi Umum</h4>
        <p className="box-body">{item.misconception}</p>
      </div>

      {/* Box 2: Dampak di Fasilitas Daur Ulang (White/Border Box) */}
      <div className="detail-box box-recycling-impact">
        <h4 className="box-title text-gray-800">
          Dampak di Fasilitas Daur Ulang
        </h4>
        <p className="box-body">{item.recyclingImpact}</p>
      </div>

      {/* Section 3: Bedah Fakta Ilmiah (Text with Green Title) */}
      <div className="detail-science-section">
        <h4 className="science-title">Bedah Fakta Ilmiah</h4>
        <p className="science-body">{item.scientificFact}</p>
      </div>

      {/* Box 4: Langkah nyata mulai besok (Light Green Box) */}
      <div className="detail-box box-action-tip">
        <h4 className="box-title text-green-800">Langkah nyata mulai besok</h4>
        <p className="box-body text-green-900">{item.actionTip}</p>
      </div>
    </div>
  );
}

export default function EndScreen({ stats, onPlayAgain }) {
  const [filter, setFilter] = useState('all'); // 'all' | 'mistakes'
  const [copiedShare, setCopiedShare] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [mobileExpandedId, setMobileExpandedId] = useState(null);
  const itemRefs = useRef({});

  // Trigger celebration confetti on mount
  useEffect(() => {
    try {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#005235', '#15803D', '#B45309', '#DCFCE7'],
      });
    } catch {
      // ignore
    }
  }, []);

  // Consolidate unique items sorted during the session
  const sessionItems = useMemo(() => {
    const itemMap = new Map();

    (stats.records || []).forEach((record) => {
      const existing = itemMap.get(record.item.id);
      if (!existing) {
        itemMap.set(record.item.id, {
          item: record.item,
          wasTricked: !record.isCorrect,
          correctCount: record.isCorrect ? 1 : 0,
          wrongCount: record.isCorrect ? 0 : 1,
        });
      } else {
        if (!record.isCorrect) existing.wasTricked = true;
        if (record.isCorrect) existing.correctCount += 1;
        else existing.wrongCount += 1;
      }
    });

    return Array.from(itemMap.values());
  }, [stats.records]);

  // Filtered items based on active tab
  const filteredItems = useMemo(() => {
    if (filter === 'mistakes') {
      return sessionItems.filter((entry) => entry.wasTricked);
    }
    return sessionItems;
  }, [sessionItems, filter]);

  // Derive active entry purely during render
  const activeEntry = useMemo(() => {
    if (filteredItems.length === 0) return null;
    if (selectedItemId) {
      const found = filteredItems.find((e) => e.item.id === selectedItemId);
      if (found) return found;
    }
    // Fallback: prefer first tricked item, otherwise first item in filtered list
    const firstTricked = filteredItems.find((e) => e.wasTricked);
    return firstTricked || filteredItems[0];
  }, [filteredItems, selectedItemId]);

  const totalItemsCount = sessionItems.length;
  const trickedCount = sessionItems.filter((e) => e.wasTricked).length;

  const divertedWeightKg = stats.divertedWeightKg ?? 0;

  // Share score action (mendukung Web Share API bawaan & fallback Clipboard API)
  const handleShare = async () => {
    const shareUrl = 'https://sortircepat.vercel.app';
    const text =
      `🌱 Aku berhasil memilah ${stats.totalWeightKg} kg sampah dengan tepat di Sortir Cepat (${divertedWeightKg} kg organik & daur ulang)!\n\n` +
      `Skor: ${stats.score.toLocaleString('id-ID')}\n` +
      `Akurasi: ${stats.accuracy}%\n` +
      `Max Combo: x${stats.maxCombo}\n\n` +
      `Yuk, uji insting pilah sampahmu juga!\n\n` +
      `Main di:\n` +
      `${shareUrl}\n\n` +
      `#SortirCepat #BukanSekadarTong #PeduliLingkungan`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Sortir Cepat — Bukan Sekadar Tong',
          text,
        });
        setCopiedShare(true);
        setTimeout(() => setCopiedShare(false), 2500);
        return;
      } catch (err) {
        if (err.name === 'AbortError') return;
      }
    }

    if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(text);
        setCopiedShare(true);
        setTimeout(() => setCopiedShare(false), 2500);
      } catch {
        // Fallback handled
      }
    }
  };

  // Pilih item untuk desktop (selalu terpilih) dan toggle pop-down khusus mobile portrait
  const handleSelectItem = (itemId) => {
    setSelectedItemId(itemId);
    const willOpen = mobileExpandedId !== itemId;
    setMobileExpandedId(willOpen ? itemId : null);

    if (
      willOpen &&
      typeof window !== 'undefined' &&
      window.matchMedia('(max-width: 768px) and (orientation: portrait)').matches
    ) {
      setTimeout(() => {
        const el = itemRefs.current[itemId];
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 150);
    }
  };

  return (
    <div className="end-screen-container">
      {/* 1. Top Summary Card */}
      <div className="summary-card">
        <div className="summary-left">
          {/* Status badge pill & New Record badge */}
          <div className="summary-badges-row">
            <div className="summary-badge-pill">
              {stats.finishReason === 'lives_out' ? (
                <>
                  <AlertTriangle size={15} className="text-amber-600" />
                  <span>Bar Kesehatan Bumi Habis!</span>
                </>
              ) : (
                <>
                  <CheckCircle2 size={15} className="text-green-700" />
                  <span>Sesi 60 detik selesai!</span>
                </>
              )}
            </div>

            {stats.isNewRecord && (
              <div className="summary-record-badge">
                <Trophy size={14} />
                <span>Rekor Baru!</span>
              </div>
            )}
          </div>

          {/* Main Headline */}
          <h1 className="summary-headline">
            Kamu berhasil memilah {stats.totalWeightKg} kg sampah dengan tepat!
          </h1>

          {/* Environmental Subtext */}
          <p className="summary-subtext">
            Termasuk <strong>{divertedWeightKg} kg</strong> sampah organik &amp;
            daur ulang yang berpotensi dialihkan dari TPA.{' '}
            <span className="summary-estimate-note">
              (Estimasi edukatif berdasarkan asumsi bobot simulasi per item)
            </span>
          </p>

          {/* Action buttons */}
          <div className="summary-actions">
            <button
              type="button"
              className="btn-main-lagi"
              onClick={onPlayAgain}
            >
              <RotateCcw size={18} />
              <span>Main Lagi</span>
            </button>

            <button
              type="button"
              className="btn-share-result"
              onClick={handleShare}
              title="Salin ringkasan hasil untuk dibagikan"
            >
              {copiedShare ? (
                <>
                  <Check size={18} className="text-green-600" />
                  <span>Tersalin!</span>
                </>
              ) : (
                <>
                  <Share2 size={18} />
                  <span>Bagikan Skor</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right 2x2 Stats Grid */}
        <div className="summary-stats-grid">
          {/* Box 1: Skor Akhir & Best Score */}
          <div className="stat-box">
            <span className="stat-box-label">SKOR AKHIR</span>
            <span className="stat-box-value">
              {stats.score.toLocaleString('id-ID')}
            </span>
            <span className="stat-box-sub">
              Best Score: {(stats.bestScore ?? stats.score).toLocaleString('id-ID')}
            </span>
          </div>

          {/* Box 2: Akurasi */}
          <div className="stat-box">
            <span className="stat-box-label">AKURASI</span>
            <span className="stat-box-value">{stats.accuracy}%</span>
          </div>

          {/* Box 3: Tepat / Salah */}
          <div className="stat-box">
            <span className="stat-box-label">TEPAT / SALAH</span>
            <span className="stat-box-value">
              {stats.correctCount} / {stats.wrongCount}
            </span>
          </div>

          {/* Box 4: Max Combo */}
          <div className="stat-box">
            <span className="stat-box-label">MAX COMBO</span>
            <span className="stat-box-value">x{stats.maxCombo}</span>
          </div>
        </div>
      </div>

      {/* 2. Edukasi & Bedah Jebakan Section */}
      <div className="education-section">
        {/* Section Header with Filter Pills */}
        <div className="education-header">
          <div className="education-title-group">
            <h2 className="education-title">Edukasi & Bedah Jebakan</h2>
            <p className="education-subtitle">
              Klik salah satu barang di kiri untuk membedah lapisan material dan
              alasan mengapa ia sering salah tong.
            </p>
          </div>

          {/* Filter Tabs Toggle */}
          <div className="filter-pill-group">
            <button
              type="button"
              className={`filter-tab-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              Semua ({totalItemsCount})
            </button>
            <button
              type="button"
              className={`filter-tab-btn ${filter === 'mistakes' ? 'active' : ''}`}
              onClick={() => setFilter('mistakes')}
            >
              Terkecoh ({trickedCount})
            </button>
          </div>
        </div>

        {/* 2-Column Edukasi Layout */}
        <div className="education-grid">
          {/* Left Column: Item List */}
          <div className="education-list-col">
            {filteredItems.length === 0 ? (
              <div className="empty-filter-state">
                <CheckCircle2 size={36} className="text-green-600 mb-2" />
                <p>
                  Luar biasa! Tidak ada item yang membuatmu terkecoh pada filter
                  ini.
                </p>
              </div>
            ) : (
              filteredItems.map((entry) => {
                const isSelected = activeEntry?.item.id === entry.item.id;
                const isMobileExpanded = mobileExpandedId === entry.item.id;
                return (
                  <div
                    key={entry.item.id}
                    className="edu-list-item-wrapper"
                    ref={(el) => {
                      itemRefs.current[entry.item.id] = el;
                    }}
                  >
                    <div
                      className={`edu-list-item ${isSelected ? 'selected' : ''} ${isMobileExpanded ? 'mobile-expanded' : ''
                        }`}
                      onClick={() => handleSelectItem(entry.item.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleSelectItem(entry.item.id);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-expanded={isMobileExpanded}
                    >
                      <div className="edu-list-icon">
                        <ItemIcon
                          name={entry.item.icon}
                          size={24}
                          className={
                            isSelected || isMobileExpanded
                              ? 'edu-icon-svg-active'
                              : 'edu-icon-svg'
                          }
                        />
                      </div>
                      <div className="edu-list-meta">
                        <h4 className="edu-list-name">{entry.item.name}</h4>
                        <span className="edu-list-status">
                          {entry.wasTricked
                            ? 'terkecoh di sesi ini'
                            : 'berhasil di hindari'}
                        </span>
                      </div>
                      <ChevronDown
                        size={18}
                        className="edu-mobile-chevron"
                        aria-hidden="true"
                      />
                    </div>

                    {/* Panel Pop-Down Khusus Mobile Portrait */}
                    <div
                      className={`edu-mobile-accordion-wrapper ${isMobileExpanded ? 'open' : ''
                        }`}
                      aria-hidden={!isMobileExpanded}
                    >
                      <div className="edu-mobile-accordion-inner">
                        {isMobileExpanded && (
                          <EducationDetailCard
                            item={entry.item}
                            onCloseMobile={() => setMobileExpandedId(null)}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Right Column: Detailed Breakdown Card (Desktop / Landscape) */}
          <div className="education-detail-col">
            {activeEntry ? (
              <EducationDetailCard item={activeEntry.item} />
            ) : (
              <div className="no-item-selected">
                Pilih barang di sebelah kiri untuk melihat bedah materinya.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3. Tiga Kebiasaan yang Paling Berdampak */}
      <div className="impact-habits-section">
        <h3 className="impact-habits-title">
          Tiga kebiasaan yang paling berdampak
        </h3>
        <ol className="impact-habits-list">
          <li>
            <strong>1. Kosongkan dan keringkan</strong> kemasan sebelum masuk
            daur ulang.
          </li>
          <li>
            <strong>2. Pisahkan B3</strong> (seperti baterai, obat, lampu, cat,
            dll.) ke wadah sendiri dan setor ke titik pengumpulan sampah.
          </li>
          <li>
            <strong>3. Kurangi sumbernya.</strong> Tolak struk, sedotan, dan
            styrofoam yang tidak perlu.
          </li>
        </ol>
      </div>
    </div>
  );
}
