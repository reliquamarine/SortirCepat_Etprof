import React, { useState, useEffect, useMemo } from 'react';
import confetti from 'canvas-confetti';
import ItemIcon from './ItemIcon';
import { CATEGORIES } from '../data/trashItems';
import { RotateCcw, Share2, Check, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function EndScreen({ stats, onPlayAgain }) {
  const [filter, setFilter] = useState('all'); // 'all' | 'mistakes'
  const [copiedShare, setCopiedShare] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState(null);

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

  // Calculate CO2 emissions prevented (~1.4 kg CO2 per kg of correctly sorted waste)
  const co2PreventedKg = (stats.totalWeightKg * 1.4).toFixed(1);

  // Share score action (mendukung Web Share API bawaan & fallback Clipboard API)
  const handleShare = async () => {
    const shareUrl = 'https://sortircepat.vercel.app';
    const text =
      `🌱 Aku berhasil menyelamatkan ${stats.totalWeightKg} kg sampah dari TPA di Sortir Cepat!\n\n` +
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
          url: shareUrl,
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

  const activeCategoryMeta = activeEntry
    ? CATEGORIES[activeEntry.item.category.toUpperCase()] || CATEGORIES.RESIDU
    : CATEGORIES.RESIDU;

  return (
    <div className="end-screen-container">
      {/* 1. Top Summary Card */}
      <div className="summary-card">
        <div className="summary-left">
          {/* Status badge pill */}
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

          {/* Main Headline */}
          <h1 className="summary-headline">
            Kamu berhasil menyelamatkan {stats.totalWeightKg}kg sampah dari TPA
            hari ini!
          </h1>

          {/* Environmental Subtext */}
          <p className="summary-subtext">
            Pemilahan tepatmu setara mencegah {co2PreventedKg} kg emisi CO2 dan
            menjaga kesegaran ekosistem kota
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
          {/* Box 1: Skor Akhir */}
          <div className="stat-box">
            <span className="stat-box-label">SKOR AKHIR</span>
            <span className="stat-box-value">
              {stats.score.toLocaleString('id-ID')}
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
                return (
                  <div
                    key={entry.item.id}
                    className={`edu-list-item ${isSelected ? 'selected' : ''}`}
                    onClick={() => setSelectedItemId(entry.item.id)}
                    role="button"
                    tabIndex={0}
                  >
                    <div className="edu-list-icon">
                      <ItemIcon
                        name={entry.item.icon}
                        size={24}
                        className={isSelected ? 'text-white' : 'text-gray-700'}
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
                  </div>
                );
              })
            )}
          </div>

          {/* Right Column: Detailed Breakdown Card */}
          <div className="education-detail-col">
            {activeEntry ? (
              <div className="edu-detail-card">
                {/* Header with Category Badge */}
                <div className="detail-top-bar">
                  <div className="detail-header-left">
                    <div className="detail-icon-circle">
                      <ItemIcon name={activeEntry.item.icon} size={28} />
                    </div>
                    <div>
                      <span className="detail-composition-tag">
                        Komposisi : {activeEntry.item.composition}
                      </span>
                      <h3 className="detail-item-title">
                        {activeEntry.item.name}
                      </h3>
                    </div>
                  </div>

                  <span
                    className="detail-category-badge"
                    style={{
                      backgroundColor: activeCategoryMeta.bgColor,
                      borderColor: activeCategoryMeta.borderColor,
                      color: activeCategoryMeta.color,
                    }}
                  >
                    {activeCategoryMeta.name}
                  </span>
                </div>

                {/* Box 1: Miskonsepsi Umum (Pink Box) */}
                <div className="detail-box box-misconception">
                  <h4 className="box-title text-red-700">Miskonsepsi Umum</h4>
                  <p className="box-body">{activeEntry.item.misconception}</p>
                </div>

                {/* Box 2: Dampak di Fasilitas Daur Ulang (White/Border Box) */}
                <div className="detail-box box-recycling-impact">
                  <h4 className="box-title text-gray-800">
                    Dampak di Fasilitas Daur Ulang
                  </h4>
                  <p className="box-body">{activeEntry.item.recyclingImpact}</p>
                </div>

                {/* Section 3: Bedah Fakta Ilmiah (Text with Green Title) */}
                <div className="detail-science-section">
                  <h4 className="science-title">Bedah Fakta Ilmiah</h4>
                  <p className="science-body">
                    {activeEntry.item.scientificFact}
                  </p>
                </div>

                {/* Box 4: Langkah nyata mulai besok (Light Green Box) */}
                <div className="detail-box box-action-tip">
                  <h4 className="box-title text-green-800">
                    Langkah nyata mulai besok
                  </h4>
                  <p className="box-body text-green-900">
                    {activeEntry.item.actionTip}
                  </p>
                </div>
              </div>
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
